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
    <div role="region" aria-label="Pavizham Assistant chat" className="pv-chat">
      <button
        ref={launcherRef}
        type="button"
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close Pavizham Assistant chat" : "Open Pavizham Assistant chat"}
        onClick={() => setOpen((value) => !value)}
        className="pv-chat-launcher"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.1-3.4A7.96 7.96 0 0 1 4 12z" fill="currentColor" />
        </svg>
      </button>

      <div id="chat-panel" hidden={!open} className="pv-chat-panel">
        <div className="pv-chat-head pv-on-dark">
          <div>
            <strong className="pv-chat-title">Pavizham Assistant</strong>
            <span className="pv-chat-sub">Usually replies in a few seconds</span>
          </div>
          <button
            type="button"
            aria-label="Close chat"
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
            className="pv-chat-close"
          >
            ×
          </button>
        </div>

        {/* role="log" announces new replies; tabIndex lets keyboard users scroll it. */}
        <div
          ref={messagesRef}
          role="log"
          aria-label="Conversation"
          tabIndex={0}
          className="pv-chat-log"
        >
          {messages.map((message) => (
            <div key={message.id} className="pv-chat-msg" data-who={message.who}>
              {message.text}
            </div>
          ))}
        </div>

        <div className="pv-chat-chips">
          {quickReplies.map((reply) => (
            <button
              key={reply.key}
              type="button"
              onClick={() => handleQuickReply(reply.key, reply.label)}
              className="pv-chat-chip"
            >
              {reply.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="pv-chat-form">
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
            className="pv-chat-input"
          />
          <button type="submit" aria-label="Send message" className="pv-chat-send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12l16-7-6 7 6 7-16-7z" fill="currentColor" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
