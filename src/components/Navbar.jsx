import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import useScrollPosition from "../hooks/useScrollPosition";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useData } from "../context/DataContext";
import { timeAgo } from "../utils/formatters";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const scrolled = useScrollPosition(30);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { wishlist, notifications, unreadNotifications, markNotificationsRead } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleToggleNotifications = () => {
    setNotifOpen((open) => {
      const next = !open;
      if (next) markNotificationsRead();
      return next;
    });
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [navigate]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <>
      <header className={`lh-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container-xl lh-navbar-inner">
          <NavLink to="/" className="lh-logo">
            <span className="lh-logo-mark">
              <i className="bi bi-mortarboard-fill" />
            </span>
            LearnHub
          </NavLink>

          <nav className="lh-nav-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `lh-nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="lh-nav-actions">
            <button
              type="button"
              className="btn-lh-icon lh-desktop-only"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} />
            </button>

            {isAuthenticated && (
              <div className="lh-dropdown lh-desktop-only" ref={notifRef}>
                <button
                  type="button"
                  className="btn-lh-icon position-relative"
                  onClick={handleToggleNotifications}
                  aria-label="Notifications"
                  title="Notifications"
                >
                  <i className="bi bi-bell" />
                  {unreadNotifications > 0 && (
                    <span
                      className="position-absolute badge rounded-pill bg-danger"
                      style={{ top: -4, right: -4, fontSize: "0.62rem" }}
                    >
                      {unreadNotifications}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="lh-dropdown-menu" style={{ width: 320, maxHeight: 380, overflowY: "auto" }}>
                    <div className="px-2 pb-2 mb-1 border-bottom d-flex justify-content-between align-items-center">
                      <span className="fw-semibold" style={{ fontSize: "0.9rem" }}>Notifications</span>
                    </div>
                    {notifications.length === 0 ? (
                      <div className="text-center py-4" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
                        <i className="bi bi-bell-slash d-block mb-2" style={{ fontSize: "1.4rem" }} />
                        No notifications yet
                      </div>
                    ) : (
                      notifications.slice(0, 10).map((n) => (
                        <div key={n.id} className="lh-dropdown-item" style={{ cursor: "default", whiteSpace: "normal", alignItems: "flex-start" }}>
                          <i className={`bi ${n.icon}`} style={{ marginTop: 2 }} />
                          <div>
                            <div style={{ fontSize: "0.82rem", lineHeight: 1.3 }}>{n.message}</div>
                            <div style={{ fontSize: "0.72rem", color: "var(--lh-text-muted)" }}>{timeAgo(n.createdAt)}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {isAuthenticated && (
              <NavLink
                to="/wishlist"
                className="btn-lh-icon lh-desktop-only position-relative"
                aria-label="Wishlist"
                title="Wishlist"
              >
                <i className="bi bi-heart" />
                {wishlist.length > 0 && (
                  <span
                    className="position-absolute badge rounded-pill bg-danger"
                    style={{ top: -4, right: -4, fontSize: "0.62rem" }}
                  >
                    {wishlist.length}
                  </span>
                )}
              </NavLink>
            )}

            {isAuthenticated ? (
              <div className="lh-dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className="btn-lh-icon p-0 overflow-hidden"
                  onClick={() => setDropdownOpen((o) => !o)}
                  aria-label="Account menu"
                >
                  <img src={user.avatar} alt={user.name} className="w-100 h-100" style={{ objectFit: "cover" }} />
                </button>
                {dropdownOpen && (
                  <div className="lh-dropdown-menu">
                    <div className="px-2 pb-2 mb-1 border-bottom">
                      <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>{user.name}</div>
                      <div className="text-truncate" style={{ fontSize: "0.78rem", color: "var(--lh-text-light)" }}>{user.email}</div>
                    </div>
                    <NavLink to="/dashboard" className="lh-dropdown-item"><i className="bi bi-speedometer2" /> Dashboard</NavLink>
                    <NavLink to="/my-learning" className="lh-dropdown-item"><i className="bi bi-play-circle" /> My Learning</NavLink>
                    <NavLink to="/achievements" className="lh-dropdown-item"><i className="bi bi-award" /> Achievements</NavLink>
                    <NavLink to="/certificates" className="lh-dropdown-item"><i className="bi bi-patch-check" /> Certificates</NavLink>
                    <NavLink to="/wishlist" className="lh-dropdown-item"><i className="bi bi-heart" /> Wishlist</NavLink>
                    <NavLink to="/profile" className="lh-dropdown-item"><i className="bi bi-person" /> Profile</NavLink>
                    <div className="lh-dropdown-divider" />
                    <button type="button" className="lh-dropdown-item text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="d-none d-md-flex align-items-center gap-2">
                <NavLink to="/login" className="btn-lh btn-lh-ghost btn-lh-sm">Log In</NavLink>
                <NavLink to="/register" className="btn-lh btn-lh-primary btn-lh-sm">Sign Up</NavLink>
              </div>
            )}

            <button
              type="button"
              className="lh-mobile-toggle"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <i className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"}`} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="lh-mobile-menu d-lg-none">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `lh-nav-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="lh-dropdown-divider" />
          <button type="button" className="lh-dropdown-item" onClick={toggleTheme}>
            <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} /> Toggle theme
          </button>
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className="lh-nav-link">Dashboard</NavLink>
              <NavLink to="/my-learning" className="lh-nav-link">My Learning</NavLink>
              <NavLink to="/wishlist" className="lh-nav-link">Wishlist</NavLink>
              <NavLink to="/profile" className="lh-nav-link">Profile</NavLink>
              <button type="button" className="btn-lh btn-lh-outline mt-2" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <div className="d-flex gap-2 mt-2">
              <NavLink to="/login" className="btn-lh btn-lh-ghost flex-fill">Log In</NavLink>
              <NavLink to="/register" className="btn-lh btn-lh-primary flex-fill">Sign Up</NavLink>
            </div>
          )}
        </div>
      )}
    </>
  );
}
