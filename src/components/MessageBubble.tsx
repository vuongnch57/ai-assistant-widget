import React from "react";
import clsx from "clsx";

interface MessageBubbleProps {
  sender: "user" | "ai";
  text: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  sender,
  text,
}) => {
  const isUser = sender === "user";

  return (
    <div
      className={clsx("flex mb-3", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={clsx(
          "px-4 py-3 rounded-2xl max-w-[80%] text-sm shadow-lg border-2 transition-all duration-200 relative overflow-hidden group",
          isUser
            ? "bg-gradient-cyber text-white rounded-br-none border-cyan-400/50 hover:shadow-glow hover:border-cyan-300"
            : "bg-gradient-ai-message text-white rounded-bl-none border-slate-500/50 hover:bg-gradient-dark-light hover:border-slate-400"
        )}
      >
        {/* Strong gradient overlay for user messages */}
        {isUser && (
          <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
        {/* Additional glow effect for user messages */}
        {isUser && (
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
        <span className="relative z-10 drop-shadow-sm">{text}</span>
      </div>
    </div>
  );
};
