import { createContext, useState, useMemo } from "react";

export const UserContext = createContext({
  user: "",
  room: "",
  setUser: () => {},
  setRoom: () => {},
  clear: () => {}
});

export function UserProvider({ children }) {
  const [user, setUser] = useState(localStorage.getItem("cs_user") || "");
  const [room, setRoom] = useState(localStorage.getItem("cs_room") || "");

  const value = useMemo(() => ({
    user,
    room,
    setUser: (v) => {
      setUser(v);
      localStorage.setItem("cs_user", v ?? "");
    },
    setRoom: (v) => {
      setRoom(v);
      localStorage.setItem("cs_room", v ?? "");
    },
    clear: () => {
      setUser("");
      setRoom("");
      localStorage.removeItem("cs_user");
      localStorage.removeItem("cs_room");
    }
  }), [user, room]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
