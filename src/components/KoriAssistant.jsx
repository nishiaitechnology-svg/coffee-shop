import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, X, Send, ArrowUpRight, Sparkles } from 'lucide-react';
import { CAFE_INFO, scrollToSection } from '../data/cafeData';
import { generateKoriResponse } from '../services/koriAssistantService';

const INITIAL_QUICK_REPLIES = [
  'Explore the menu',
  'Recommend a matcha',
  "What's your best seller?",
  'Where is your café?',
];

const WELCOME_MESSAGE = {
  id: 'welcome-1',
  sender: 'assistant',
  text: 'Hey there! Welcome to KŌRI. Looking for your perfect matcha moment?',
  quickReplies: INITIAL_QUICK_REPLIES,
};

function MatchaCupIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 9h11v5a5.5 5.5 0 0 1-11 0V9Z" />
      <path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8.5 5.5c0-1 .8-1.5.8-2.5" />
      <path d="M12.5 5.5c0-1 .8-1.5.8-2.5" />
      <line x1="6.5" y1="12" x2="14.5" y2="12" strokeOpacity="0.6" />
    </svg>
  );
}

export default function KoriAssistant({ onSelectDrink }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Show subtle greeting tooltip shortly after page load
  useEffect(() => {
    const showTimer = setTimeout(() => {
      if (!isOpen) setShowTooltip(true);
    }, 1600);
    return () => clearTimeout(showTimer);
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setShowTooltip(false);
  };

  const handleSendMessage = async (rawText) => {
    const text = (rawText ?? inputValue).trim();
    if (!text || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Subtle natural concierge pacing
    await new Promise((resolve) => setTimeout(resolve, 550));
    const reply = await generateKoriResponse(text);

    const assistantMsg = {
      id: `assistant-${Date.now()}`,
      sender: 'assistant',
      text: reply.text,
      actions: reply.actions,
      quickReplies: reply.quickReplies,
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMsg]);
  };

  const handleActionClick = (action) => {
    if (action.type === 'navigate' && action.targetId) {
      scrollToSection(action.targetId);
    } else if (action.type === 'select_drink' && action.drinkId) {
      onSelectDrink?.(action.drinkId);
      scrollToSection('home');
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Subtle Greeting Tooltip */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="mb-3 mr-1 flex items-center gap-2.5 rounded-2xl border border-[#D5C2A5]/20 bg-[#211914]/95 px-3.5 py-2 text-xs text-[#D5C2A5] shadow-xl backdrop-blur-md"
          >
            <button
              type="button"
              onClick={handleOpen}
              className="text-left leading-snug hover:text-[#F5EFE6] transition-colors"
            >
              Looking for your perfect matcha?
            </button>
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              aria-label="Dismiss greeting"
              className="text-[#D5C2A5]/50 hover:text-[#D5C2A5] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[480px] max-h-[75vh] w-[calc(100vw-2rem)] sm:w-[370px] flex-col overflow-hidden rounded-2xl border border-[#D5C2A5]/15 bg-[#100D0B]/90 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D5C2A5]/10 bg-[#211914]/80 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#87966B]/40 bg-[#30231D] text-[#87966B]">
                  <MatchaCupIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-medium tracking-wide text-[#F5EFE6]">
                    {CAFE_INFO.assistantName}
                  </h3>
                  <p className="flex items-center gap-1.5 text-[11px] text-[#D5C2A5]/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#87966B]" />
                    Personal Matcha Concierge
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize chat"
                  className="rounded-lg p-1.5 text-[#D5C2A5]/70 hover:bg-[#30231D] hover:text-[#F5EFE6] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1.5 text-[#D5C2A5]/70 hover:bg-[#30231D] hover:text-[#F5EFE6] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? 'rounded-br-sm bg-[#66734D] text-[#F5EFE6]'
                          : 'rounded-bl-sm border border-[#D5C2A5]/10 bg-[#211914]/90 text-[#D5C2A5]'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Navigation / Drink Action Pills */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.actions.map((action, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleActionClick(action)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#87966B]/40 bg-[#87966B]/15 px-3 py-1 text-[11px] font-medium text-[#D5C2A5] hover:bg-[#87966B]/30 hover:text-[#F5EFE6] transition-colors"
                          >
                            {action.label}
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Quick Replies */}
                    {msg.quickReplies && msg.quickReplies.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.quickReplies.map((reply) => (
                          <button
                            key={reply}
                            type="button"
                            onClick={() => handleSendMessage(reply)}
                            className="rounded-full border border-[#D5C2A5]/15 bg-[#30231D]/70 px-2.5 py-1 text-[11px] text-[#D5C2A5]/90 hover:border-[#87966B]/50 hover:bg-[#30231D] hover:text-[#F5EFE6] transition-colors"
                          >
                            {reply}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-sm border border-[#D5C2A5]/10 bg-[#211914]/90 px-3.5 py-2.5"
                >
                  <Sparkles className="w-3 h-3 text-[#87966B] mr-1" />
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-1.5 w-1.5 rounded-full bg-[#87966B]"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        delay: dot * 0.18,
                      }}
                    />
                  ))}
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2 border-t border-[#D5C2A5]/10 bg-[#211914]/70 px-3 py-2.5"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about drinks, hours, or flavours..."
                className="flex-1 bg-transparent px-2 py-1 text-[13px] text-[#F5EFE6] placeholder-[#D5C2A5]/45 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#87966B] text-[#100D0B] disabled:opacity-40 hover:bg-[#99a87d] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Launcher Button */}
      <motion.button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? 'Close KŌRI Assistant' : 'Open KŌRI Assistant'}
        className="relative flex h-13 w-13 items-center justify-center rounded-full border border-[#D6C3A5]/25 bg-[#21130F]/95 text-[#D6C3A5] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md hover:border-[#9BAA78]/70 hover:text-[#F5EFE6] transition-colors"
      >
        {!isOpen && (
          <span className="absolute top-0.5 right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#21130F] bg-[#9BAA78]" />
        )}
        {isOpen ? <X className="w-5 h-5" /> : <MatchaCupIcon className="w-6 h-6 text-[#9BAA78]" />}
      </motion.button>
    </div>
  );
}
