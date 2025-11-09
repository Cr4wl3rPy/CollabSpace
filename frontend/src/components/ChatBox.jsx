import useChat from "../hooks/useChat.js";

export default function ChatBox({ user, room }) {
  const { messages, text, setText, send } = useChat(user, room);

  function onSubmit(e) {
    e.preventDefault();
    send();
  }

  return (
    <div className="panel chat">
      <div className="chat-header">Chat de sala {room || "-"}</div>

      <div className="msgs">
        {messages.length === 0 ? (
          <div className="muted">No hay mensajes todavía…</div>
        ) : (
          messages.map(m => (
            <div key={m.id} className="msg">
              <b>{m.user}:</b> {m.text} <span className="time">({m.ts})</span>
            </div>
          ))
        )}
      </div>

      <form className="send-row" onSubmit={onSubmit}>
        <input
          className="input"
          placeholder="Escribe un mensaje…"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button className="btn" type="submit">Enviar</button>
      </form>
    </div>
  );
}
