import { useState } from "react";

export default function Login() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  function goToRoom(e) {
    e.preventDefault();
    if (!name.trim() || !room.trim()) {
      alert("Por favor ingresa tu nombre y el ID de la sala.");
      return;
    }
    const url = `/room?user=${encodeURIComponent(name.trim())}&room=${encodeURIComponent(room.trim())}`;
    window.location.href = url;
  }

  return (
    <div className="center-page">
      <div className="card">
        <h1>
          Collab<span className="accent">Space</span>
        </h1>
        <p className="sub">Colabora en tiempo real con tu equipo</p>

        <form onSubmit={goToRoom}>
          <label className="label">Nombre de usuario</label>
          <input
            className="input"
            placeholder="Ingresa tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="label">ID de sala</label>
          <input
            className="input"
            placeholder="Sala-1, Proyecto, etc."
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />

          <button className="btn" type="submit">Entrar a la sala</button>
        </form>

        <a
          className="small-link"
          href="#"
          onClick={(ev) => { ev.preventDefault(); alert("Demo: recuperación de contraseña (no implementado)"); }}
        >
          ¿Olvidaste tu contraseña?
        </a>

        <p className="footer" style={{ paddingTop: 16, paddingBottom: 0 }}>
          © 2025 CollabSpace • UI/UX Persona 4
        </p>
      </div>
    </div>
  );
}
