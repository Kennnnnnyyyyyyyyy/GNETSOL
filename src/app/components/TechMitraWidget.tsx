"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function KoalaMateWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Namaste! I am TechMitra 🇮🇳🤖 — how can I help ya today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Auto-open after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: userMessage }]);
    setLoading(true);

    const res = await fetch("/api/koalamate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage, history: messages }),
    });

    const data = await res.json();
    const botReply = data.reply;

    // Typing animation
    let index = 0;
    let currentText = "";
    setMessages((prev) => [...prev, { from: "bot", text: "" }]);

    const typeInterval = setInterval(() => {
      currentText += botReply[index];
      index++;

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { from: "bot", text: currentText };
        return updated;
      });

      if (index >= botReply.length) {
        clearInterval(typeInterval);
        setLoading(false);
      }
    }, 20);
  };

  return (
    <>
      {!open && (
        <button
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white text-3xl p-5 rounded-full z-50 shadow-2xl animate-bounce"
          onClick={() => setOpen(true)}
          aria-label="Open KoalaMate"
        >
          💬
        </button>
      )}

      {open && (
        <div
          className="fixed bottom-24 right-4 w-[90vw] max-w-sm h-[65vh] md:w-[340px] md:h-[500px]
                     bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 
                     rounded-xl shadow-2xl flex flex-col z-50 animate-fadeInUp"
        >
          {/* Header */}
          <div className="bg-blue-600 text-white px-4 py-3 rounded-t-xl font-semibold text-sm flex justify-between items-center">
            TechMitra 🇮🇳🤖
            <button
              onClick={() => setOpen(false)}
              className="text-white font-bold text-lg"
              aria-label="Close Chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 text-sm scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] break-words px-4 py-2 rounded-lg whitespace-pre-wrap ${
                  msg.from === "bot"
                    ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white self-start"
                    : "bg-blue-600 text-white self-end ml-auto"
                }`}
              >
                {msg.from === "bot" ? (
                  <ReactMarkdown
                    components={{
                      a: (props) => (
                        <a
                          {...props}
                          className="text-blue-600 underline hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      ),
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            ))}
            {loading && (
              <div className="text-gray-400 italic text-xs">TechMitra is thinking…</div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
            <input
              className="flex-1 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={loading}
            />
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-md text-sm"
              onClick={sendMessage}
              disabled={loading}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
