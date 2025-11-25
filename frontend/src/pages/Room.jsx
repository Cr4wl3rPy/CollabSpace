import TopBar from "../components/TopBar.jsx";
import Whiteboard from "../components/Whiteboard.jsx";
import ChatBox from "../components/ChatBox.jsx";
import UserList from "../components/UserList.jsx";

function getQuery(name) {
  const p = new URLSearchParams(window.location.search);
  return p.get(name) || "";
}

export default function Room() {
  const user = getQuery("user") || "angel";
  const room = getQuery("room") || "2910";

  function goHome() {
    window.location.href = "/";
  }

  return (
    <>
      <TopBar user={user} room={room} onChangeRoom={goHome} />
      <div className="room-grid">
        <div className="panel" style={{ minHeight: 520 }}>
          <div className="placeholder-center">Whiteboard Placeholder</div>
        </div>

        <div className="stack">
          <div className="panel" style={{ minHeight: 260 }}>
            <div className="placeholder-center">ChatBox Placeholder</div>
          </div>
          <div className="panel" style={{ minHeight: 220 }}>
            <div className="placeholder-center">UserList Placeholder</div>
          </div>
        </div>
      </div>
      <div className="footer">© 2025 CollabSpace • UI/UX Persona 4</div>
    </>
  );
}
