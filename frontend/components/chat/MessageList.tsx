import React, { useRef, useEffect } from 'react';
import { Message } from './Message';

interface MessageListProps {
    messages: { role: 'user' | 'assistant' | 'tool', content: string }[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex-1 overflow-y-auto p-4">
            {messages.map((msg, idx) => (
                <Message key={idx} role={msg.role} content={msg.content} />
            ))}
            <div ref={bottomRef} />
        </div>
    );
};
