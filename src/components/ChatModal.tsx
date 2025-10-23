import { useChatStore } from "../store/chatStore";
import { MessageBubble } from "./MessageBubble";
import { TypingAnimation } from "./TypingAnimation";
import { useState, useEffect } from "react";

interface Props {
  onClose: () => void;
  onSend: (msg: string) => void;
}

export const ChatModal: React.FC<Props> = ({ onClose, onSend }) => {
  const { messages } = useChatStore();
  const [input, setInput] = useState("");
  const [showWelcome, setShowWelcome] = useState(false);

  // Show welcome message when chat is empty
  useEffect(() => {
    if (messages.length === 0) {
      setShowWelcome(true);
    } else {
      setShowWelcome(false);
    }
  }, [messages.length]);

  return (
    <div className="w-80 max-h-[500px] min-h-[300px] bg-gradient-modal shadow-widget-lg rounded-2xl flex flex-col border-2 border-cyan-500/30 backdrop-blur-sm relative overflow-hidden">
      {/* Strong gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-blue-900/30 to-purple-900/20 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-dark opacity-40 pointer-events-none"></div>
      
      <div className="p-4 border-b-2 border-cyan-500/30 font-semibold flex justify-between items-center text-white relative z-10 bg-gradient-to-r from-cyan-900/50 to-blue-900/50">
        <span className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-cyber rounded-full animate-pulse-glow shadow-lg shadow-cyan-400/50"></div>
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-bold">AI Assistant</span>
        </span>
        <button 
          onClick={onClose}
          className="text-cyan-300 hover:text-white hover:bg-gradient-cyber rounded-lg p-1 transition-all duration-200 border border-cyan-500/30 hover:border-cyan-400"
        >
          ✕
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-slate-900/50 to-slate-800/30 relative z-10">
        {showWelcome ? (
          <div className="flex justify-start">
            <div className="bg-gradient-ai-message text-white px-4 py-3 rounded-2xl rounded-bl-none max-w-[80%] border border-slate-500/50 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-gradient-cyber rounded-full animate-pulse"></div>
                <span className="text-cyan-300 text-xs font-medium">AI Assistant</span>
              </div>
              <TypingAnimation 
                text="👋 Hello! I'm your AI assistant. How can I help you today?"
                speed={30}
                className="text-sm"
              />
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <MessageBubble key={m.id} sender={m.sender} text={m.text} />
          ))
        )}
      </div>
      <div className="p-4 border-t-2 border-cyan-500/30 flex gap-3 bg-gradient-to-r from-slate-900/80 to-slate-800/80 relative z-10">
        <input
          className="flex-1 bg-gradient-dark-light border-2 border-cyan-500/30 rounded-lg px-3 py-2 text-sm text-white placeholder-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-200"
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={() => {
            onSend(input);
            setInput("");
          }}
          className="bg-gradient-fire hover:bg-gradient-fire-hover text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-slate-900 border-2 border-orange-400/60 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative z-10">Send</span>
        </button>
      </div>
    </div>
  );
};
