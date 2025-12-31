"use client";
import React from 'react';
import { ChatContainer } from '@/components/chat/ChatContainer';

export default function ChatPage() {
    return (
        <div className="flex flex-col h-full bg-[#131118]">
            <header className="bg-white/5 shadow p-4 border-b border-white/5">
                <h1 className="text-xl font-bold text-white">AI Assistant</h1>
            </header>
            <div className="flex-1 overflow-hidden relative">
                <ChatContainer />
            </div>
        </div>
    );
}
