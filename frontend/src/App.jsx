import { useState } from "react";
import Login from "./pages/Login.jsx";
import Room from "./pages/Room.jsx";

export default function App() {
  const [session, setSession] = useState(null);

  const handleJoin = ({ user, room }) => {
    const u = (user || "").trim();
    const r = (room || "").trim() || "Sala-1";
    if (!u) return alert("Escribe tu nombre de usuario");
    setSession({ user: u, room: r });
  };

  const handleLeave = () => setSession(null);

  return session
    ? <Room user={session.user} room={session.room} onBack={handleLeave} />
    : <Login onJoin={handleJoin} />;
}
