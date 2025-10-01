"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { AssistantMessagePayload } from "@/lib/validation";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the Guardian Pest Solutions assistant. Ask about pests, upload a photo for identification, or request booking help.",
    },
  ]);
  const [pendingImage, setPendingImage] = useState<{ preview: string; base64: string; mimeType: string } | null>(null);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed && !pendingImage) {
      return;
    }

    const nextMessages: ChatMessage[] = trimmed
      ? [...messages, { role: "user", content: trimmed }]
      : [...messages, { role: "user", content: "[Image uploaded]" }];

    setMessages(nextMessages);
    setInput("");
    setStatus("loading");
    scrollToBottom();

    try {
      const payload: AssistantMessagePayload = {
        messages: nextMessages.map((msg) => ({ role: msg.role, content: msg.content })),
        image: pendingImage
          ? {
              base64: pendingImage.base64,
              mimeType: pendingImage.mimeType,
            }
          : undefined,
      };

      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Assistant unavailable");
      }

      const data = (await response.json()) as { reply: string };
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
      setPendingImage(null);
      setStatus("idle");
      scrollToBottom();
    } catch {
      setStatus("error");
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "I could not reach the AI assistant right now. Please try again or call our team at (800) 555-0199.",
        },
      ]);
      scrollToBottom();
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.split(",")[1];
      if (!base64) {
        return;
      }
      setPendingImage({
        preview: URL.createObjectURL(file),
        base64,
        mimeType: file.type,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="mb-4 w-80 rounded-3xl border border-emerald-100 bg-white shadow-2xl">
          <div className="flex items-center justify-between rounded-t-3xl bg-emerald-600 px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Guardian Pest Solutions Assistant</p>
              <p className="text-xs text-emerald-100">AI-powered pest expert</p>
            </div>
            <button aria-label="Close assistant" onClick={() => setIsOpen(false)} className="text-white/70">
              ×
            </button>
          </div>
          <div className="flex max-h-96 flex-col gap-3 overflow-y-auto px-4 py-4 text-sm text-slate-700">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-50 text-slate-800"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {pendingImage ? (
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl bg-emerald-600 px-4 py-3 text-white">
                  <p className="text-xs font-semibold">Image attached</p>
                  <div className="mt-2 overflow-hidden rounded-xl border border-white/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pendingImage.preview} alt="Attachment preview" className="h-auto w-full" />
                  </div>
                </div>
              </div>
            ) : null}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={sendMessage} className="flex flex-col gap-2 border-t border-emerald-100 px-4 py-4">
            <label className="flex cursor-pointer items-center gap-2 rounded-full border border-emerald-100 px-3 py-2 text-xs text-emerald-600 hover:border-emerald-200">
              <input type="file" accept="image/*" hidden onChange={handleFileChange} />
              Upload pest photo
            </label>
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question..."
                className="h-11 flex-1 rounded-full border border-emerald-100 px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex h-11 w-20 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                Send
              </button>
            </div>
            {status === "error" ? (
              <p className="text-xs text-rose-600">Could not reach the assistant. Try again shortly.</p>
            ) : null}
          </form>
        </div>
      ) : null}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-xl font-semibold text-white shadow-xl shadow-emerald-600/30"
        aria-label="Toggle Guardian Pest Solutions assistant"
      >
        {isOpen ? "–" : "AI"}
      </button>
    </div>
  );
}
