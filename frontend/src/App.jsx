import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Guide from "./pages/Guide";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/" className="brand">
          HANDSPEAK
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/watch">Watch</NavLink>
          <NavLink to="/guide">Guide</NavLink>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/guide" element={<Guide />} />
      </Routes>
    </>
  );
}