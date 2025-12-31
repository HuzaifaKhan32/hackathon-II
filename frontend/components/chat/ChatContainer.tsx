"use client";
import React, { useState, useEffect } from 'react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { sendChatMessage, fetchChatHistory } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export const ChatContainer: React.FC = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant' | 'tool', content: string }[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            fetchChatHistory(user.id).then(history => {
                if (history && history.length > 0) {
                    const mapped = history.map((msg: any) => ({
                        role: msg.role,
                        content: msg.content
                    }));
                    setMessages(mapped);
                } else {
                    setMessages([{ 
                        role: 'assistant', 
                        content: "Hello! I'm your AI assistant. How can I help you manage your tasks today?" 
                    }]);
                }
            }).catch(error => {
                console.error("Failed to fetch chat history:", error);
                setMessages([{ 
                    role: 'assistant', 
                    content: "Hello! I'm your AI assistant. How can I help you manage your tasks today?" 
                }]);
            });
        }
    }, [user]);

    const handleSend = async (text: string) => {
        if (!user) return;
        
        const newMsg = { role: 'user' as const, content: text };
        setMessages(prev => [...prev, newMsg]);
        setLoading(true);

        try {
            const res = await sendChatMessage(user.id, text);
            const aiMsg = { role: 'assistant' as const, content: res.response };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { role: 'assistant' as const, content: "Error: Could not process message." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50"> 
            <MessageList messages={messages} />
            {loading && <div className="px-4 text-sm text-gray-500">AI is typing...</div>}
            <ChatInput onSend={handleSend} disabled={loading} />
        </div>
    );
};
