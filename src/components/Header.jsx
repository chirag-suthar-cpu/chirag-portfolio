import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Handles smooth scroll for anchors on Home page
  const handleAnchorClick = (e, targetId) => {
    if (location.pathname !== "/") {
      // If not on home, go to home first
      e.preventDefault();
      navigate("/"); // navigate to home
      setTimeout(() => {
        const target = document.querySelector(targetId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 50); // small delay to wait for page render
    } else {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <h2 className="logo">Chirag's Portfolio</h2>

        {/* Desktop nav */}
        <nav className="nav-links">
          <a href="#home" onClick={(e) => handleAnchorClick(e, "#home")}>Home</a>
          <a href="#work" onClick={(e) => handleAnchorClick(e, "#work")}>Work</a>
          <a href="#about" onClick={(e) => handleAnchorClick(e, "#about")}>About</a>
          <a href="#skills" onClick={(e) => handleAnchorClick(e, "#skills")}>Skills</a>
          <a href="#contact" onClick={(e) => handleAnchorClick(e, "#contact")}>Contact</a>
          <Link to="/certifications" onClick={() => setMenuOpen(false)}>Certifications</Link>
        </nav>

        {/* Mobile Hamburger */}
        <div className="mobile-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>☰</div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="mobile-dropdown">
            <a href="#home" onClick={(e) => handleAnchorClick(e, "#home")}>Home</a>
            <a href="#work" onClick={(e) => handleAnchorClick(e, "#work")}>Work</a>
            <a href="#about" onClick={(e) => handleAnchorClick(e, "#about")}>About</a>
            <a href="#skills" onClick={(e) => handleAnchorClick(e, "#skills")}>Skills</a>
            <a href="#contact" onClick={(e) => handleAnchorClick(e, "#contact")}>Contact</a>
            <Link to="/certifications" onClick={() => setMenuOpen(false)}>Certifications</Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
