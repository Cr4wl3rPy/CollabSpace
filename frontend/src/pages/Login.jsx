export default function Login() {
  function handleSubmit(e) {
  e.preventDefault();

  const user = e.currentTarget.user.value.trim();
  const room = e.currentTarget.room.value.trim();

  if (!user || !room) {
    alert("Por favor, ingresa tu nombre y un ID de sala antes de continuar.");
    return;
  }

  window.location.href = `/room?user=${encodeURIComponent(user)}&room=${encodeURIComponent(room)}`;
}


  return (
    <div className="center-page">
      <div className="card">
        <h1>Collab<span className="accent">Space</span></h1>
        <p className="sub">Colabora en tiempo real con tu equipo</p>

        <form onSubmit={handleSubmit}>
          <label className="label" htmlFor="user">Nombre de usuario</label>
          <input id="user" name="user" className="input" placeholder="Ingresa tu nombre" />

          <label className="label" htmlFor="room">ID de sala</label>
          <input id="room" name="room" className="input" placeholder="Sala-1, Proyecto, etc." />

          <button className="btn" type="submit">Entrar a la sala</button>
        </form>

        <a className="small-link" href="#">¿Olvidaste tu contraseña?</a>
        <div className="footer">© 2025 CollabSpace • UI/UX Persona 4</div>
      </div>
    </div>
  );
}
