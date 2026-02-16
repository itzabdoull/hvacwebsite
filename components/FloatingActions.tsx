
import React from 'react';
import { Phone, MessageCircle, Bot } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

interface FloatingActionsProps {
  onOpenAI: () => void;
  isAIChatOpen: boolean;
}

const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenAI, isAIChatOpen }) => {
  if (isAIChatOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-40 md:bottom-8 md:right-8">
      {/* AI Assistant Button */}
      <button
        onClick={onOpenAI}
        className="bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
        title="Chat with AI Support"
      >
        <Bot size={28} className="group-hover:rotate-12 transition-transform" />
      </button>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center animate-bounce hover:animate-none"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} fill="currentColor" />
      </a>

      {/* Call Button */}
      <a
        href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
        className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
        title="Call Us Now"
      >
        <Phone size={28} fill="currentColor" />
      </a>
    </div>
  );
};

export default FloatingActions;
