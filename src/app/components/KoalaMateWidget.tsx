"use client";

import { useState } from "react";

export default function KoalaMateWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "G’day mate! I’m KoalaMate 🐨 — how can I help ya today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { from: "user", text: userMessage }]);
    setLoading(true);

    const res = await fetch("/api/koalamate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage, history: messages }),
    });

    const data = await res.json();
    setMessages(prev => [...prev, { from: "bot", text: data.reply }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full cursor-pointer z-50 shadow-lg"
        onClick={() => setOpen(!open)}
      >
        💬
      </div>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 h-96 bg-white border rounded-xl shadow-lg z-50 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-2 text-sm">
            {messages.map((msg, i) => (
              <div key={i} className={`text-${msg.from === "bot" ? "gray-800" : "blue-600"}`}>
                <strong>{msg.from === "bot" ? "KoalaMate" : "You"}:</strong> {msg.text}
              </div>
            ))}
            {loading && <div className="text-gray-400 italic">KoalaMate’s thinking...</div>}
          </div>

          <div className="p-2 border-t flex gap-1">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 p-2 border rounded"
              placeholder="Ask me anything..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-3 rounded"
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
