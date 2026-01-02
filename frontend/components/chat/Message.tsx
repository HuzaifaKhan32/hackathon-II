import React from 'react';

interface MessageProps {
    role: 'user' | 'assistant' | 'tool';
    content: string;
}

export const Message: React.FC<MessageProps> = ({ role, content }) => {
    const isUser = role === 'user';
    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
            <div className={`max-w-[80%] rounded-lg p-3 ${isUser ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                {content}
            </div>
        </div>
    );
};
