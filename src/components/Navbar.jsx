import { ShiledCheck, Menu, X } from "lucide-react";

import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">

            {/* LOGO */}
            <a href="/" className="navbar-logo">
                <ShieldCheck size={28} />
                <span>FALSE<span className="logo-highlight">FACET</span></span>
            </a>

            {/* NAVIGATION LINKS */}
            <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
                <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
                <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            </div>

            {/* BUTTONS */}
            <div className="navbar-actions">
                <button className="login-btn">Log In</button>
                <button className="signup-btn">Sign Up</button>
            </div>

            {/* MOBILE MENU */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
            >
                {menuOpen ? <X /> : <Menu />}
            </button>

        </nav>
    );
}

export default Navbar;