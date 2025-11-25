import TopBar from "../components/TopBar.jsx";
import ChatBox from "../components/ChatBox.jsx";

export default function Room() {
  const params = new URLSearchParams(window.location.search);
  const user = params.get("user") || "";
  const room = params.get("room") || "";

  function handleExit() {
    window.location.href = "/";
  }

  return (
    <div>
      <TopBar user={user} room={room} onExit={handleExit} />

      <div className="room-grid">
        <div className="panel">Whiteboard Placeholder</div>

        <div className="stack">
          {/* AQUÍ va el chat funcional */}
          <ChatBox user={user} room={room} />
          <div className="panel">UserList Placeholder</div>
        </div>
      </div>

      <div className="footer">© 2025 CollabSpace • UI/UX Persona 4</div>
    </div>
  );
}
