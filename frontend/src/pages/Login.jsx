import { useState } from "react";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

export default function Login({ onJoin }) {
  const [user, setUser] = useState("");
  const [room, setRoom] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onJoin?.({ user, room });
  };

  return (
    <div className="center-screen">
      <div className="card">
        <h1 className="brand">Collab<b>Space</b></h1>
        <p className="sub">Colabora en tiempo real con tu equipo</p>

        <form className="form" onSubmit={submit}>
          <Input
            label="Nombre de usuario"
            placeholder="Ingresa tu nombre"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            autoFocus
          />
          <Input
            label="ID de sala (opcional)"
            placeholder="Sala-1, Proyecto, etc."
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <Button type="submit">Entrar a la sala</Button>
        </form>

        <a className="link" href="#" onClick={(e)=>e.preventDefault()}>
          ¿Olvidaste tu contraseña?
        </a>

        <div className="footer">© 2025 CollabSpace • UI/UX Persona 4</div>
      </div>
    </div>
  );
}
