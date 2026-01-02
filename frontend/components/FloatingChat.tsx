"use client";
import React, { useState } from 'react';
import { ChatContainer } from './chat/ChatContainer';
import { useAuth } from '@/context/AuthContext';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat Window */}
      {isOpen && (
        <div 
          className="w-[450px] h-[600px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-6rem)] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200 animate-slide-in-up"
        >
          {/* Header */}
          <div className="bg-[#15121e] p-4 flex justify-between items-center shrink-0">
             <div className="flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-cyan-400">smart_toy</span>
                <span className="font-bold">AI Assistant</span>
             </div>
             <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
             >
               <span className="material-symbols-outlined">close</span>
             </button>
          </div>
          
          {/* Content */}
          <div className="flex-1 overflow-hidden relative text-black">
             <ChatContainer />
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full bg-gradient-to-br from-[#895bf5] to-[#6c42ca] text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-105 transition-all duration-300 flex items-center justify-center"
        >
            <span className="material-symbols-outlined text-2xl">smart_toy</span>
        </button>
      )}
    </div>
  );
}
