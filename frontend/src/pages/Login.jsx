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

  const canSubmit = name.trim() && room.trim();

  return (
    <div className="center-page">
      <div className="card">
        <h1 id="loginTitle">
          Collab<span className="accent">Space</span>
        </h1>
        <p className="sub">Colabora en tiempo real con tu equipo</p>

        <form onSubmit={goToRoom} aria-labelledby="loginTitle">
          <label className="label" htmlFor="username">Nombre de usuario</label>
          <input
            id="username"
            name="username"
            className="input"
            placeholder="Ingresa tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
            autoComplete="username"
          />

          <label className="label" htmlFor="room">ID de sala</label>
          <input
            id="room"
            name="room"
            className="input"
            placeholder="Sala-1, Proyecto, etc."
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            required
            autoComplete="one-time-code"
          />

          <button
            className="btn"
            type="submit"
            disabled={!canSubmit}
            aria-disabled={!canSubmit}
          >
            Entrar a la sala
          </button>
        </form>

        <a
          className="small-link"
          href="#"
          onClick={(ev) => {
            ev.preventDefault();
            alert("Demo: recuperación de contraseña (no implementado)");
          }}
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
