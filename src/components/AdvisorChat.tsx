/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, StartupIdea } from "../types";
import { Send, Bot, User, HelpCircle, Loader2, Play } from "lucide-react";

interface AdvisorChatProps {
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isSending: boolean;
  activeIdea: StartupIdea | null;
}

const INSTANT_QUESTIONS = [
  "Draft a 30-second YC demo day elevator pitch.",
  "How should I secure my first 100 organic beta testers?",
  "What critical legal/regulatory hurdles should I anticipate?",
  "Create a landing page copy template for this product.",
];

export default function AdvisorChat({ messages, onSendMessage, isSending, activeIdea }: AdvisorChatProps) {
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;
    onSendMessage(inputValue);
    setInputValue("");
  };

  const handleInstantAsk = (question: string) => {
    if (isSending) return;
    onSendMessage(question);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row overflow-hidden max-w-5xl mx-auto h-[600px]" id="advisor-chat-root">
      
      {/* Side consulting Prompt Guide Rail */}
      <div className="md:w-1/3 bg-slate-50 border-r border-slate-100 p-5 flex flex-col justify-between" id="advisor-chat-side-rail">
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1">
              <Bot className="w-4 h-4 text-indigo-600" />
              StartupGPT Consultant
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Your strategic AI Co-founder trained on high-stakes Silicon Valley seed campaigns.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase text-slate-400 font-extrabold tracking-wider block">Interactive Prompt Rails</span>
            <div className="space-y-2">
              {INSTANT_QUESTIONS.map((question, i) => (
                <button
                  key={i}
                  onClick={() => handleInstantAsk(question)}
                  disabled={isSending}
                  className="w-full text-[11px] text-left p-2.5 bg-white hover:bg-indigo-50 hover:border-indigo-200 border border-slate-150 rounded-xl transition duration-150 text-slate-700 font-medium leading-normal flex items-start gap-1.5 disabled:opacity-50"
                  id={`instant-prompt-btn-${i}`}
                >
                  <Play className="w-2.5 h-2.5 text-indigo-600 mt-1 flex-shrink-0" />
                  <span>{question}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeIdea && (
          <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl mt-4">
            <span className="text-[9px] font-extrabold uppercase text-indigo-500 tracking-wider block">Currently Consulting For</span>
            <span className="text-xs font-extrabold text-slate-900 block truncate mt-0.5">{activeIdea.name}</span>
            <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5 leading-normal">{activeIdea.description}</p>
          </div>
        )}
      </div>

      {/* Primary Conversation Screen */}
      <div className="flex-1 flex flex-col justify-between bg-white h-full">
        {/* Messages view */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 font-sans text-sm" id="chat-messages-container">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
              <Bot className="w-12 h-12 text-indigo-200" />
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Welcome to your Co-founder board!</h5>
                <p className="text-xs text-slate-500 max-w-sm mt-1">
                  Ask me anything about launching, sourcing early users, designing legal sheets, or writing deck slides.
                </p>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isBot = msg.role === "model";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3.5 max-w-[85%] ${
                    isBot ? "mr-auto" : "ml-auto flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                      isBot ? "bg-indigo-50 text-indigo-700 border-indigo-100" : "bg-slate-900 text-white border-slate-950"
                    }`}
                  >
                    {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  <div className="space-y-1">
                    <div
                      className={`rounded-2xl p-4 shadow-sm border ${
                        isBot
                          ? "bg-slate-50 border-slate-150 text-slate-800"
                          : "bg-indigo-600 border-indigo-700 text-white"
                      }`}
                    >
                      <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 block font-mono text-right scale-95 pr-1">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })
          )}

          {isSending && (
            <div className="flex items-start gap-3.5 max-w-[80%] mr-auto">
              <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                <span className="text-xs text-slate-500 font-medium">StartupGPT is thinking...</span>
              </div>
            </div>
          )}

          <div ref={scrollRef}></div>
        </div>

        {/* Input box */}
        <form onSubmit={handleSubmit} className="border-t border-slate-100 p-4 shrink-0 flex gap-2 bg-slate-50/50">
          <input
            type="text"
            placeholder={isSending ? "Consultant is reviewing..." : "Type your question or choose prompts..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isSending}
            className="flex-1 bg-white border border-slate-200 focus:border-indigo-600 rounded-xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-indigo-600 disabled:opacity-50 text-slate-800"
            id="chat-message-input-text"
          />
          <button
            type="submit"
            disabled={isSending || !inputValue.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-xl transition flex items-center justify-center disabled:opacity-50"
            id="chat-message-submit-btn"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
