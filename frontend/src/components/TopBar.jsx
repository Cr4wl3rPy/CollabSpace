export default function TopBar({ user = "angel", room = "2910", onChangeRoom }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-dot" />
        CollabSpace
      </div>

      <div className="chips">
        <span className="chip">👤 {user}</span>
        <span className="chip">🏷️ Sala: <strong style={{ color: "#dfe7ff" }}>{room}</strong></span>
        <button className="cta" onClick={onChangeRoom}>Entrar a otra sala</button>
      </div>
    </header>
  );
}
