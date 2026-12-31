
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

function NavIcon({ type }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "home" && (
        <>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-8h6v8" />
        </>
      )}

      {type === "watch" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m10 8 6 4-6 4z" />
        </>
      )}

      {type === "guide" && (
        <>
          <path d="M12 7v14" />
          <path d="M3 4c4-1 7 0 9 3 2-3 5-4 9-3v14c-4-1-7 0-9 3-2-3-5-4-9-3z" />
        </>
      )}
    </svg>
  );
}

const NAV_ITEMS = [
  { path: "/", label: "Home", icon: "home" },
  { path: "/watch", label: "Watch", icon: "watch" },
  { path: "/guide", label: "Guide", icon: "guide" },
];

export default function Navbar() {
  return (
    <header className="hs-navbar">
      <nav
        className="hs-navbar-inner"
        aria-label="Main navigation"
      >
        <NavLink
          to="/"
          end
          className="hs-navbar-brand"
        >
          <span
            className="hs-navbar-logo"
            aria-hidden="true"
          >
            ✋
          </span>

          <div className="hs-navbar-brand-text">
            <span className="hs-navbar-title">
              HANDSPEAK
            </span>

            <span className="hs-navbar-subtitle">
              Gesture-controlled player
            </span>
          </div>
        </NavLink>

        <div className="hs-navbar-links">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `hs-nav-link${isActive ? " hs-nav-link-active" : ""}`
              }
            >
              <NavIcon type={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
