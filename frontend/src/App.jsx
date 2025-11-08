import Login from "./pages/Login.jsx";
import Room from "./pages/Room.jsx";

export default function App() {
  const path = window.location.pathname;
  if (path === "/room") return <Room />;
  return <Login />;
}
