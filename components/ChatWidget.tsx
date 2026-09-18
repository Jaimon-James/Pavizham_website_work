"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { answers, greeting, matchMessage, quickReplies, type ChatAnswerKey } from "@/lib/chatbot-demo";

type Message = { id: number; text: string; who: "bot" | "user" | "typing" };

let nextId = 1;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, text: greeting, who: "bot" }]);
  const [input, setInput] = useState("");
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight });
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function addMessage(text: string, who: "bot" | "user") {
    setMessages((prev) => [...prev, { id: nextId++, text, who }]);
  }

  function botReply(text: string) {
    const typingId = nextId++;
    setMessages((prev) => [...prev, { id: typingId, text: "…", who: "typing" }]);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(
      () => {
        setMessages((prev) => [...prev.filter((m) => m.id !== typingId), { id: nextId++, text, who: "bot" }]);
      },
      reduceMotion ? 0 : 600,
    );
  }

  function handleQuickReply(key: ChatAnswerKey, label: string) {
    addMessage(label, "user");
    botReply(answers[key]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    addMessage(value, "user");
    setInput("");
    botReply(matchMessage(value));
  }

  return (
    <div
      role="region"
      aria-label="Pavizham Assistant chat"
      className="fixed right-5 bottom-[calc(env(safe-area-inset-bottom,0px)+20px)] z-[70]"
    >
      <button
        ref={launcherRef}
        type="button"
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close Pavizham Assistant chat" : "Open Pavizham Assistant chat"}
        onClick={() => setOpen((value) => !value)}
        className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-brand text-on-brand shadow-[0_24px_48px_-28px_rgba(30,42,24,0.4)] transition-transform hover:scale-[1.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.1-3.4A7.96 7.96 0 0 1 4 12z" fill="currentColor" />
        </svg>
      </button>

      <div
        id="chat-panel"
        hidden={!open}
        className="absolute right-0 bottom-[74px] flex max-h-[min(520px,70vh)] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-[0_24px_48px_-28px_rgba(30,42,24,0.4)]"
      >
        <div className="flex items-start justify-between bg-brand px-[18px] py-4 text-on-brand">
          <div>
            <strong className="block text-[15px]">Pavizham Assistant</strong>
            <span className="mt-0.5 block text-[11.5px] opacity-80">Usually replies in a few seconds</span>
          </div>
          <button
            type="button"
            aria-label="Close chat"
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center text-xl leading-none opacity-85 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-brand"
          >
            ×
          </button>
        </div>

        <div ref={messagesRef} className="flex min-h-[140px] flex-1 flex-col gap-2.5 overflow-y-auto p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[84%] rounded-[14px] px-[13px] py-2.5 text-[13.5px] leading-[1.45] ${
                message.who === "user"
                  ? "self-end rounded-br-[4px] bg-brand text-on-brand"
                  : `self-start rounded-bl-[4px] bg-sage ${message.who === "typing" ? "italic opacity-60" : ""}`
              }`}
            >
              {message.text}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {quickReplies.map((reply) => (
            <button
              key={reply.key}
              type="button"
              onClick={() => handleQuickReply(reply.key, reply.label)}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-[13px] text-[12.5px] text-ink transition-colors hover:border-brand hover:bg-sage focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {reply.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line px-3.5 py-3">
          <label htmlFor="chat-input" className="sr-only">
            Type a message
          </label>
          <input
            ref={inputRef}
            id="chat-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type a question…"
            autoComplete="off"
            className="flex-1 rounded-full border border-line bg-bg px-3.5 py-2.5 text-[13.5px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-brand text-on-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12l16-7-6 7 6 7-16-7z" fill="currentColor" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
