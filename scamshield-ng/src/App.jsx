import { useState, useEffect } from "react";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Pricing from "./pages/Pricing";
import Dashboard from "./pages/Dashboard";

const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;600&display=swap";
fontLink.rel = "stylesheet";
if (!document.head.querySelector("[data-fonts='scamshield']")) {
  fontLink.setAttribute("data-fonts", "scamshield");
  document.head.appendChild(fontLink);
}

export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("scamshield_user");
      if (stored) { setUser(JSON.parse(stored)); setPage("dashboard"); }
    } catch (e) {}
  }, []);

  const navigate = (to) => { setPage(to); window.scrollTo(0, 0); };
  const login = (userData) => { localStorage.setItem("scamshield_user", JSON.stringify(userData)); setUser(userData); setPage("dashboard"); };
  const logout = () => { localStorage.removeItem("scamshield_user"); setUser(null); setPage("landing"); };
  const props = { navigate, user, login, logout };

  switch (page) {
    case "landing": return <Landing {...props} />;
    case "auth": return <Auth {...props} />;
    case "pricing": return <Pricing {...props} />;
    case "dashboard": return <Dashboard {...props} />;
    default: return <Landing {...props} />;
  }
}