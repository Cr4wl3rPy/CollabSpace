export default function TopBar({ user, room, onExit }) {
  return (
    <div className="topbar">
      <div className="brand">
        <span className="brand-dot" />
        Collab<span className="accent">Space</span>
      </div>

      <div className="chips">
        <span className="chip">🧑‍💻 {user || "anon"}</span>
        <span className="chip">🏷️ Sala: {room || "-"}</span>
        <button
          className="cta"
          onClick={onExit}
          aria-label="Salir de la sala"
          title="Salir de la sala"
        >
          Salir de la sala
        </button>
      </div>
    </div>
  );
}
