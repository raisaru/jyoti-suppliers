import { useState, useEffect } from "react";
import "../../styles/header.css";
import { Link } from "react-router-dom";

// The beautiful white transparent logo file location
import logo from "../../assets/img/icons/logo.png";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    // Dynamic side-effect to lock page scrolling when the sidebar drawer is open
    useEffect(() => {
        if (menuOpen) {
            document.body.classList.add("no-scroll");
        } else {
            document.body.classList.remove("no-scroll");
        }

        // Clean up class if component unmounts unexpectedly
        return () => document.body.classList.remove("no-scroll");
    }, [menuOpen]);

    return (
        <div className="header">
            <div className="header__wrapper">

                {/* Main Branding Logo - Hidden inside mobile drawer view */}
                <Link to="/" className="header__logo" onClick={() => setMenuOpen(false)}>
                    <img src={logo} alt="Jyoti Suppliers Logo" className="logo-img" width="70" height="70" />
                </Link>

                {/* Hamburger Activation Button */}
                <div
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "✖" : "☰"}
                </div>

                {/* Full-screen Blur Backdrop Overlay */}
                <div
                    className={`menu-backdrop ${menuOpen ? "active" : ""}`}
                    onClick={() => setMenuOpen(false)} // Clicking the blurred space closes the menu!
                />

                {/* Slide-out Navigation Drawer Panel */}
                <nav className={`header__nav ${menuOpen ? "active" : ""}`}>
                    
                    {/* Specialized Mobile Drawer Branding Logo Header */}
                    <Link to="/" className="mobile-logo" onClick={() => setMenuOpen(false)}>
                        <img src={logo} alt="Jyoti Suppliers Logo" className="logo-img" width="70" height="70" />
                    </Link>
                    
                    <ul>
                        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
                        <li><Link to="/product" onClick={() => setMenuOpen(false)}>Product</Link></li>
                        <li><Link to="/event" onClick={() => setMenuOpen(false)}>Event</Link></li>
                        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
                    </ul>
                </nav>

            </div>
        </div>
    );
}

export default Header;