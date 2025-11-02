export default function TopBar({ user, room, onChangeRoom }) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <span className="logo-dot" />
        <span className="brand">CollabSpace</span>
      </div>

      <div className="topbar__right">
        <span className="pill">
          <span className="emoji">👤</span> {user || "User"}
        </span>
        <span className="pill">
          <span className="emoji">🏷️</span> Sala: {room || "-"}
        </span>
        <button className="btn btn--action" onClick={onChangeRoom}>
          Entrar a otra sala
        </button>
      </div>
    </header>
  );
}
