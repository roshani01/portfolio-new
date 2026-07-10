"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquareCode, X, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi there! I am Roshani's AI Assistant, built using a LangGraph-inspired routing system. Ask me anything about her projects, experience, technical stack, or how to hire her!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const quickPrompts = [
    "What is Roshani's tech stack?",
    "Tell me about her AI agent projects.",
    "Where does she work currently?",
    "How can I contact her?",
  ];

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Send to Next.js API route
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });
      const data = await res.json();

      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: data.reply || "I encountered an error trying to process that. Please try asking about her skills or experience!",
            timestamp: new Date(),
          },
        ]);
      }, 1000); // Simulate thinking delay
    } catch (err) {
      console.error("Chat API error:", err);
      // Client-side fallback if server-side is offline
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "I couldn't reach the backend server, but here is a quick answer: Roshani is a Full Stack AI Developer experienced in Next.js, LangGraph, and OpenAI GPT-4. Reach her at roshanim075@gmail.com!",
            timestamp: new Date(),
          },
        ]);
      }, 1000);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        id="ai-chat-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-tr from-neon-cyan to-neon-blue text-bg-obsidian shadow-lg shadow-neon-cyan/30 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:scale-110 transition-all duration-300 cursor-pointer"
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquareCode className="w-6 h-6 animate-pulse" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[350px] sm:w-[400px] h-[500px] z-50 rounded-3xl overflow-hidden glass-panel border border-border-dark shadow-2xl flex flex-col transition-all duration-300 transform scale-100 opacity-100">
          
          {/* Chat Header */}
          <div className="bg-[#0f1524] px-6 py-4 flex items-center justify-between border-b border-border-dark">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-neon-cyan" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary flex items-center space-x-1">
                  <span>AI Agent Assistant</span>
                  <Sparkles className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
                </h3>
                {/* Status line removed */}
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-bg-obsidian/40">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-start space-x-2`}
              >
                {msg.sender === "bot" && (
                  <div className="w-7 h-7 rounded-md bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-neon-purple" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-neon-cyan to-neon-blue text-bg-obsidian font-semibold rounded-tr-none"
                      : "bg-[#131b2e] text-text-primary border border-border-dark rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === "user" && (
                  <div className="w-7 h-7 rounded-md bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-neon-cyan" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-start space-x-2">
                <div className="w-7 h-7 rounded-md bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-neon-purple" />
                </div>
                <div className="bg-[#131b2e] text-text-secondary border border-border-dark rounded-2xl rounded-tl-none px-4 py-3 text-xs flex space-x-1.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length === 1 && (
            <div className="px-6 py-2 border-t border-border-dark bg-[#0f1524]/20 flex flex-wrap gap-2">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="text-[10px] bg-[#131b2e] hover:bg-neon-cyan/10 border border-border-dark hover:border-neon-cyan/45 text-text-secondary hover:text-neon-cyan px-2.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-4 bg-[#0f1524] border-t border-border-dark flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Roshani's work..."
              className="flex-1 bg-bg-obsidian border border-border-dark focus:border-neon-cyan rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-neon-cyan hover:bg-neon-cyan/95 text-bg-obsidian transition-colors cursor-pointer"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
