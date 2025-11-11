import TopBar from "../components/TopBar.jsx";
import Whiteboard from "../components/Whiteboard.jsx";
import ChatBox from "../components/ChatBox.jsx";
import UserList from "../components/UserList.jsx";

function getParams() {
  const q = new URLSearchParams(window.location.search);
  return {
    user: q.get("user") || "",
    room: q.get("room") || ""
  };
}

export default function Room() {
  const { user, room } = getParams();

  // Si falta user o room, vuelve al login
  if (!user || !room) {
    window.location.href = "/";
    return null;
  }

  function handleExit() {
    window.location.href = "/";
  }

  return (
    <>
      <TopBar user={user} room={room} onExit={handleExit} />

      <main className="room-grid">
        <section className="panel" aria-label="Pizarra colaborativa">
          <Whiteboard />
        </section>

        <div className="stack" aria-label="Panel lateral">
          <section className="panel" aria-label="Chat">
            <ChatBox user={user} room={room} />
          </section>
          <section className="panel" aria-label="Usuarios en la sala">
            <UserList room={room} />
          </section>
        </div>
      </main>

      <footer className="footer">
        © 2025 CollabSpace • UI/UX Persona 4
      </footer>
    </>
  );
}
