import { useState } from "react";

export default function useChat(user, room) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  function send() {
    const t = text.trim();
    if (!t) return;
    const now = new Date().toLocaleTimeString("es-DO", { hour12: false });
    setMessages(m => [
      ...m,
      {
        id: (crypto?.randomUUID && crypto.randomUUID()) || Date.now(),
        user: user || "anon",
        text: t,
        ts: now
      }
    ]);
    setText("");
  }

  return { messages, text, setText, send, room, user };
}
