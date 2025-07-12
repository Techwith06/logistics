import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const styles = {
    navbar: {
      display: "flex",
      width: "100%",
      fontFamily: "sans-serif",
      flexWrap: "wrap",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 1000,
      backgroundColor: "#0f172a",
    },
    logoContainer: {
      flex: "0 0 20%",
      backgroundColor: "#38bdf8",
      color: "#fff",
      padding: "1rem 1.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    logo: {
      fontSize: "2rem",
      fontWeight: "bold",
      textAlign: "center",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      alignItems: "center",
      gap: "0.3rem",
    },
    logoNumber: {
      fontSize: "2.4rem",
      fontWeight: 900,
      background: "linear-gradient(45deg, #06b6d4, #3b82f6)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
    },
    logoText: {
      color: "#f8fafc",
      fontWeight: 600,
      letterSpacing: "1px",
      textTransform: "uppercase",
    },
    linksContainer: {
      flex: "1",
      backgroundColor: "#0f172a",
      padding: "1rem 1rem",
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
    },
    links: {
      listStyle: "none",
      display: "flex",
      gap: "1rem",
      margin: 0,
      padding: 0,
      flexWrap: "nowrap",
      overflow: "hidden",
    },
    link: {
      color: "#f8fafc",
      textDecoration: "none",
      fontWeight: 500,
      transition: "color 0.3s ease",
      fontSize: "1rem",
      whiteSpace: "nowrap",
    },
    activeLink: {
      color: "#38bdf8",
      borderBottom: "2px solid #38bdf8",
    },
    menuIcon: {
      display: "none",
      fontSize: "1.5rem",
      color: "#f8fafc",
      cursor: "pointer",
    },
    dropdown: {
      position: "absolute",
      top: "100%",
      right: 0,
      backgroundColor: "#0f172a",
      width: "100%",
      display: menuOpen ? "flex" : "none",
      flexDirection: "column",
      padding: "1rem 0",
      zIndex: 100,
    },
    dropdownLink: {
      color: "#f8fafc",
      textDecoration: "none",
      fontWeight: 500,
      fontSize: "1rem",
      padding: "0.5rem 1rem",
      transition: "color 0.3s ease",
    },
  };

  const handleHover = (e, color) => {
    e.target.style.color = color;
  };

  return (
    <>
      <nav style={styles.navbar}>
        <div style={styles.logoContainer}>
          <div className="navbar-logo" style={styles.logo}>
            <span style={styles.logoNumber}>6</span>
            <span style={styles.logoText}>Logistics</span>
          </div>
        </div>

        <div style={styles.linksContainer}>
          <ul className="navbar-links" style={styles.links}>
            <li className="navbar-item">
              <NavLink
                to="/"
                end
                className="navbar-link"
                style={({ isActive }) =>
                  isActive ? { ...styles.link, ...styles.activeLink } : styles.link
                }
                onMouseEnter={(e) => handleHover(e, "#38bdf8")}
                onMouseLeave={(e) => handleHover(e, "#f8fafc")}
              >
                Home
              </NavLink>
            </li>
            <li className="navbar-item">
              <NavLink
                to="/shop"
                className="navbar-link"
                style={({ isActive }) =>
                  isActive ? { ...styles.link, ...styles.activeLink } : styles.link
                }
                onMouseEnter={(e) => handleHover(e, "#38bdf8")}
                onMouseLeave={(e) => handleHover(e, "#f8fafc")}
              >
                Shop
              </NavLink>
            </li>
            <li className="navbar-item">
              <NavLink
                to="/contact"
                className="navbar-link"
                style={({ isActive }) =>
                  isActive ? { ...styles.link, ...styles.activeLink } : styles.link
                }
                onMouseEnter={(e) => handleHover(e, "#38bdf8")}
                onMouseLeave={(e) => handleHover(e, "#f8fafc")}
              >
                Contact
              </NavLink>
            </li>
          </ul>

          <div
            className="navbar-menu-icon"
            style={styles.menuIcon}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>
        </div>

        <div className="navbar-dropdown" style={styles.dropdown}>
          <NavLink
            to="/"
            end
            style={({ isActive }) =>
              isActive ? { ...styles.dropdownLink, ...styles.activeLink } : styles.dropdownLink
            }
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            style={({ isActive }) =>
              isActive ? { ...styles.dropdownLink, ...styles.activeLink } : styles.dropdownLink
            }
            onClick={() => setMenuOpen(false)}
          >
            Shop
          </NavLink>
          <NavLink
            to="/contact"
            style={({ isActive }) =>
              isActive ? { ...styles.dropdownLink, ...styles.activeLink } : styles.dropdownLink
            }
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>
      </nav>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;900&display=swap');
          
          body {
            padding-top: 70px;
          }
          @media (max-width: 768px) {
            .navbar-links {
              display: none !important;
            }
            .navbar-menu-icon {
              display: block !important;
            }
          }
          @media (max-width: 1024px) {
            .navbar-logo, .navbar-link, .navbar-dropdown a {
              font-size: 1rem !important;
            }
          }
          @media (max-width: 480px) {
            .navbar-logo, .navbar-link, .navbar-dropdown a {
              font-size: 0.8rem !important;
            }
          }
        `}
      </style>
    </>
  );
};

export default Navbar;
