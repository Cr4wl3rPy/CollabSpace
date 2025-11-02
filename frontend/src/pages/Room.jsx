export default function Room({ user, room, onBack }) {
  return (
    <div className="room-wrap">
      <div className="room-card">
        <h2 className="room-title">✅ SalaGamer se está renderizando</h2>
        <p className="room-sub">
          Usuario: <b>{user}</b> • Sala: <b>{room}</b>
        </p>

        <div className="row">
          <div className="box">Whiteboard Placeholder</div>
          <div className="stack">
            <div className="box">ChatBox Placeholder</div>
            <div className="box">UserList Placeholder</div>
          </div>
        </div>

        <button className="back" onClick={onBack}>Volver</button>
      </div>
    </div>
  );
}
