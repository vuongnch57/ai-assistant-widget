import React, { useState, useRef, useEffect } from "react";
import { FloatingButton } from "./FloatingButton";
import { ChatModal } from "./ChatModal";
import { useChatStore } from "../store/chatStore";
import { v4 as uuidv4 } from "uuid";
import { AnimatePresence, motion } from "framer-motion";

export const ChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { addMessage } = useChatStore();
  const modalRef = useRef<HTMLDivElement>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    addMessage({ id: uuidv4(), sender: "user", text });
    // Temporary AI echo (to test UI)
    setTimeout(() => {
      addMessage({
        id: uuidv4(),
        sender: "ai",
        text: "🤖 AI response placeholder!",
      });
    }, 600);
  };

  // Handle click outside to close modal
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div className="fixed bottom-[30px] right-[30px]">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.2 }}
          >
            <ChatModal onClose={() => setOpen(false)} onSend={handleSend} />
          </motion.div>
        )}
      </AnimatePresence>
      <FloatingButton onClick={() => setOpen(prev => !prev)} />
    </div>
  );
};
