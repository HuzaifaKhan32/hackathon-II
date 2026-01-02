import os
import google.generativeai as genai
from sqlmodel import Session, select, desc
from uuid import UUID
from mcp_server import tools
from typing import Dict, Any, List
from models import Conversation, Message
from datetime import datetime

# Initialize Gemini
API_KEY = os.environ.get("API_KEY")
if API_KEY:
    genai.configure(api_key=API_KEY)

MODEL_NAME = "gemini-2.5-flash"

def get_or_create_conversation(session: Session, user_id: UUID) -> Conversation:
    statement = select(Conversation).where(Conversation.user_id == user_id).order_by(desc(Conversation.updated_at))
    conversation = session.exec(statement).first()
    if not conversation:
        conversation = Conversation(user_id=user_id)
        session.add(conversation)
        session.commit()
        session.refresh(conversation)
    return conversation

def save_message(session: Session, user_id: UUID, conversation_id: int, role: str, content: str):
    msg = Message(user_id=user_id, conversation_id=conversation_id, role=role, content=content)
    session.add(msg)
    # Update conversation timestamp
    conversation = session.get(Conversation, conversation_id)
    if conversation:
        conversation.updated_at = datetime.now()
        session.add(conversation)
    session.commit()

def get_history(session: Session, conversation_id: int, limit: int = 10) -> List[Message]:
    statement = select(Message).where(Message.conversation_id == conversation_id).order_by(desc(Message.created_at)).limit(limit)
    msgs = session.exec(statement).all()
    return list(reversed(msgs))

def process_message(session: Session, user_id: UUID, message_text: str) -> str:
    if not API_KEY:
        return "Error: GEMINI_API_KEY not set."

    try:
        # 1. Context Management
        conversation = get_or_create_conversation(session, user_id)
        save_message(session, user_id, conversation.id, 'user', message_text)
        
        # Load history
        db_history = get_history(session, conversation.id)
        gemini_history = []
        for msg in db_history:
             if msg.role in ['user', 'assistant']:
                 role = 'user' if msg.role == 'user' else 'model'
                 # Exclude the message we just saved to avoid duplication in history?
                 # No, get_history sorts by created_at. We just saved it.
                 # Gemini start_chat history should NOT include the current new message usually?
                 # `chat.send_message` sends the new message.
                 # So we should exclude the very last user message from history passed to start_chat.
                 # Or just load previous history.
                 # If we just saved it, it's in db_history.
                 # We should filter it out or not save it yet?
                 # Better: Save it AFTER processing? No, we want to save it even if crash.
                 # We'll slice the history to exclude the last one if it matches.
                 # Simplest: Exclude the current message from history list.
                 if msg.content == message_text and msg.role == 'user' and msg == db_history[-1]:
                     continue
                 gemini_history.append({'role': role, 'parts': [msg.content]})

        # Initialize model
        model = genai.GenerativeModel(MODEL_NAME, tools=tools.TOOLS_SCHEMA)
        chat = model.start_chat(history=gemini_history, enable_automatic_function_calling=False)
        
        # Send user message
        response = chat.send_message(message_text)
        
        final_text = ""
        
        # Handle function calls loop
        max_turns = 5
        turn = 0
        
        while turn < max_turns:
            if not response.parts:
                break
                
            part = response.parts[0]
            
            if part.function_call:
                fc = part.function_call
                func_name = fc.name
                func_args = dict(fc.args)
                
                # Execute tool
                tool_result = execute_tool(session, user_id, func_name, func_args)
                
                # Send result back
                response = chat.send_message(
                    genai.protos.Content(
                        parts=[genai.protos.Part(
                            function_response=genai.protos.FunctionResponse(
                                name=func_name,
                                response=tool_result
                            )
                        )]
                    )
                )
                turn += 1
            else:
                final_text = response.text
                break
        
        if not final_text and response and response.text:
             final_text = response.text
             
        if not final_text:
            final_text = "Task completed." # Fallback if tool executed but no text generated (rare)

        # Save AI response
        save_message(session, user_id, conversation.id, 'assistant', final_text)

        return final_text

    except Exception as e:
        print(f"Error in chat processing: {e}")
        return f"I encountered an error processing your request: {str(e)}"

def execute_tool(session: Session, user_id: UUID, name: str, args: Dict[str, Any]) -> Dict[str, Any]:
    try:
        if name == "add_task":
            return tools.add_task(session, user_id, **args)
        elif name == "list_tasks":
            return tools.list_tasks(session, user_id) # list_tasks takes no kwargs based on tools.py signature?
            # tools.list_tasks(session, user_id) takes only those. args should be empty.
            # If args has content, we might ignore or pass.
            # safe to call with just required args.
        elif name == "update_task":
            return tools.update_task(session, user_id, **args)
        elif name == "complete_task":
            return tools.complete_task(session, user_id, **args)
        elif name == "delete_task":
            return tools.delete_task(session, user_id, **args)
        else:
            return {"error": f"Unknown tool: {name}"}
    except Exception as e:
        return {"error": f"Tool execution failed: {str(e)}"}
