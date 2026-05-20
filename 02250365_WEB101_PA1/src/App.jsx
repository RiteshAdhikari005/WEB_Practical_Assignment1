import { useState, useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [signinOpen, setSigninOpen] = useState(false);

  const menuRef = useRef(null);
  const signinRef = useRef(null);

  // Persist theme
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handle = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
      if (signinRef.current && !signinRef.current.contains(e.target))
        setSigninOpen(false);
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  // ── Theme colors ──────────────────────────────────────────
  const theme = {
    bg: darkMode ? "#202124" : "#fff",
    text: darkMode ? "#e8eaed" : "#202124",
    subtext: darkMode ? "#9aa0a6" : "#70757a",
    searchBg: darkMode ? "#303134" : "#fff",
    searchBorder: darkMode ? "#5f6368" : "rgba(128,128,128,0.3)",
    dropdownBg: darkMode ? "#303134" : "#fff",
    btnBg: darkMode ? "#303134" : "#f8f9fa",
    btnText: darkMode ? "#e8eaed" : "#3c4043",
    footerBg: darkMode ? "#171717" : "#f2f2f2",
  };

  // ── Handlers ─────────────────────────────────────────────
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      window.open(
        `https://www.google.com/search?q=${encodeURIComponent(query)}`,
        "_blank",
      );
    }
  };

  const handleLucky = () => {
    alert("I'm Feeling Lucky! Redirecting to a random Google result...");
  };

  const handleVoice = () => {
    alert("Voice search is a UI demo. Web Speech API integration coming soon!");
  };

  const handleAI = () => {
    alert(
      "AI Mode activated! This feature will connect to an AI API in the future.",
    );
  };

  return (
    <div className="app" style={{ background: theme.bg, color: theme.text }}>
      {/* ── Header ─────────────────────────────────────── */}
      <header className="header">
        <a href="#" style={{ color: theme.subtext }}>
          Gmail
        </a>
        <a href="#" style={{ color: theme.subtext }}>
          Images
        </a>

        {/* Hamburger menu */}
        <div ref={menuRef} style={{ position: "relative" }}>
          <button
            className="hamburger"
            onClick={() => {
              setMenuOpen((o) => !o);
              setSigninOpen(false);
            }}
            aria-label="Menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={theme.subtext}
            >
              <circle cx="5" cy="12" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="19" cy="12" r="2" />
            </svg>
          </button>

          {menuOpen && (
            <div
              className="dropdown-menu"
              style={{ background: theme.dropdownBg, color: theme.text }}
            >
              <button
                onClick={() => {
                  setDarkMode(false);
                  setMenuOpen(false);
                }}
                style={{ color: theme.text }}
              >
                ☀️ Light mode
              </button>
              <button
                onClick={() => {
                  setDarkMode(true);
                  setMenuOpen(false);
                }}
                style={{ color: theme.text }}
              >
                🌙 Dark mode
              </button>
            </div>
          )}
        </div>

        {/* Sign in button */}
        <div ref={signinRef} style={{ position: "relative" }}>
          <button
            className="signin-btn"
            onClick={() => {
              setSigninOpen((o) => !o);
              setMenuOpen(false);
            }}
          >
            Sign in
          </button>

          {signinOpen && (
            <div
              className="signin-dropdown"
              style={{ background: theme.dropdownBg, color: theme.text }}
            >
              {/* Profile */}
              <div className="signin-profile">
                <div className="avatar">G</div>
                <strong>Guest User</strong>
                <p>guest@example.com</p>
              </div>

              {/* Options */}
              <div className="signin-options">
                {[
                  { icon: "🔑", label: "Sign in with Google" },
                  { icon: "📧", label: "Sign in with Email" },
                  { icon: "📱", label: "Sign in with Phone" },
                  { icon: "➕", label: "Create account" },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => alert(`${opt.label} — frontend demo only`)}
                    style={{ color: theme.text }}
                  >
                    <span>{opt.icon}</span> {opt.label}
                  </button>
                ))}
              </div>

              {/* Links */}
              <div className="signin-links">
                <a href="#" style={{ color: theme.subtext }}>
                  Help
                </a>
                <a href="#" style={{ color: theme.subtext }}>
                  Privacy
                </a>
                <a href="#" style={{ color: theme.subtext }}>
                  Terms
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────── */}
      <main className="main">
        {/* Logo */}
        <div className="logo">
          <span className="c-blue">G</span>
          <span className="c-red">o</span>
          <span className="c-yellow">o</span>
          <span className="c-blue">g</span>
          <span className="c-green">l</span>
          <span className="c-red">e</span>
        </div>

        {/* Search */}
        <form className="search-wrapper" onSubmit={handleSearch}>
          <div
            className="search-bar"
            style={{
              background: theme.searchBg,
              borderColor: theme.searchBorder,
            }}
          >
            {/* Search icon */}
            <button type="submit" className="icon-btn" aria-label="Search">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={theme.subtext}
              >
                <path
                  d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                  stroke={theme.subtext}
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Google or type a URL"
              style={{ color: theme.text }}
              aria-label="Search"
            />

            {/* Voice icon */}
            <button
              type="button"
              className="icon-btn"
              onClick={handleVoice}
              aria-label="Voice search"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={theme.subtext}
              >
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path
                  d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"
                  stroke={theme.subtext}
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* AI mode */}
          <button
            type="button"
            className="ai-mode-btn"
            onClick={handleAI}
            style={{ borderColor: theme.searchBorder }}
          >
            ✨ AI Mode
          </button>
        </form>

        {/* Buttons */}
        <div className="action-buttons">
          <button
            onClick={handleSearch}
            style={{ background: theme.btnBg, color: theme.btnText }}
          >
            Google Search
          </button>
          <button
            onClick={handleLucky}
            style={{ background: theme.btnBg, color: theme.btnText }}
          >
            I'm Feeling Lucky
          </button>
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer
        className="footer"
        style={{ background: theme.footerBg, color: theme.subtext }}
      >
        <div className="footer-top">Bhutan</div>
        <div className="footer-bottom">
          <div className="footer-links">
            {["About", "Advertising", "Business", "How Search works"].map(
              (link) => (
                <a key={link} href="#" style={{ color: theme.subtext }}>
                  {link}
                </a>
              ),
            )}
          </div>
          <div className="footer-links">
            {["Privacy", "Terms", "Settings"].map((link) => (
              <a key={link} href="#" style={{ color: theme.subtext }}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
