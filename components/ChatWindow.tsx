
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { MOCK_PROFILES } from '../constants';
import { storageService } from '../services/storageService';

interface ChatWindowProps {
  recipientId: string;
  onBack: () => void;
  onChest: (id: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ recipientId, onBack, onChest }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const recipient = MOCK_PROFILES.find(p => p.id === recipientId);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = storageService.getMessages(recipientId);
    setMessages(saved);
  }, [recipientId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'current-user',
      text: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    storageService.saveMessage(recipientId, userMsg);
    setInputText('');

    // Update connection last message
    const conns = storageService.getConnections();
    const updated = conns.map(c => c.userId === recipientId ? { ...c, lastMessage: inputText } : c);
    storageService.setConnections(updated);

    // Simulate reply
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: recipientId,
        text: `Oi! Gostei muito do seu perfil. Como você está?`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, replyMsg]);
      storageService.saveMessage(recipientId, replyMsg);
    }, 1500);
  };

  if (!recipient) return null;

  return (
    <div className="flex flex-col h-screen max-h-screen">
      <header className="flex items-center p-4 border-b border-slate-100 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
          <i className="fa-solid fa-chevron-left text-xl"></i>
        </button>
        <div className="flex items-center ml-2 flex-1">
          <img src={recipient.photo} className="w-10 h-10 rounded-full object-cover" alt="" />
          <div className="ml-3">
            <h3 className="font-bold text-slate-800 leading-none">{recipient.name}</h3>
            <span className="text-xs text-green-500 font-medium">Online agora</span>
          </div>
        </div>
        <button 
          onClick={() => onChest(recipientId)}
          className="p-2 text-slate-400 hover:text-orange-500"
          title="Mandar para o Baú"
        >
          <i className="fa-solid fa-box-archive text-lg"></i>
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        <div className="text-center py-4">
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold bg-white px-3 py-1 rounded-full shadow-sm">
            Início da conversa
          </span>
        </div>
        {messages.map(msg => {
          const isMe = msg.senderId === 'current-user';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl shadow-sm text-sm ${
                isMe ? 'bg-orange-500 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none'
              }`}>
                {msg.text}
                <div className={`text-[9px] mt-1 opacity-70 ${isMe ? 'text-right' : 'text-left'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={sendMessage} className="p-4 bg-white border-t border-slate-100 flex items-center space-x-2">
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Diga algo..."
          className="flex-1 px-4 py-3 rounded-full bg-slate-100 outline-none focus:ring-2 focus:ring-orange-200 transition-all text-sm"
        />
        <button 
          type="submit"
          className="w-11 h-11 bumer-gradient rounded-full flex items-center justify-center text-white shadow-lg disabled:opacity-50"
          disabled={!inputText.trim()}
        >
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
