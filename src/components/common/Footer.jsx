import { useState } from "react";
import "../../styles/Footer.css";
import { Link } from "react-router-dom";

import addressImage from "../../assets/img/icons/address.svg";
import phoneImage from "../../assets/img/icons/phone.svg";
import facebookImage from "../../assets/img/icons/facebook.png";
import whatsappImage from "../../assets/img/icons/whatsapp.png";
import logo from "../../assets/img/icons/logo.png";


function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-wrapper">
                    <div className="footer-inner">
                        <div className="footer-inner-row">
                            <div className="footer-col">
                                <Link to="/" className="footer__logo" onClick={() => setMenuOpen(false)}>
                                    <img src={logo} alt="Jyoti Suppliers Logo" className="logo-img" width="70" height="70" />
                                </Link>
                                <div className="footer-contact-info">
                                    <div className="footer-item">
                                        <img src={addressImage} alt="Jyoti Suppliers Logo" />
                                        <span>Damak-5, Amdaroad, Jhapa</span>
                                    </div>
                                    <div className="footer-item">
                                        <img src={phoneImage} alt="Jyoti Suppliers Phone" />
                                        <span>9820000000</span>
                                    </div>
                                </div>
                                <div className="social-links">
                                    <a href="#" target="_blank" rel="noopener noreferrer">
                                        <img src={facebookImage} alt="Facebook" width="30" height="30" />
                                    </a>
                                    <a href="#" target="_blank" rel="noopener noreferrer">
                                        <img src={whatsappImage} alt="WhatsApp" width="30" height="30" />
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="footer-row">
                            <div className="footer-col">
                                <h4 className="footer-col-title">Our Products</h4>
                                <ul className="footer-links-list">
                                    <li><a href="#">Sanitaryware</a></li>
                                    <li><a href="#">Panchakanya CPVC Pipes</a></li>
                                    <li><a href="#">Bathroom Fittings</a></li>
                                    <li><a href="#">Water Tanks</a></li>
                                </ul>
                            </div>
                            <div className="footer-col">
                                <h4 className="footer-col-title">Authorized Brands</h4>
                                <div className="brand-badges">
                                    <span className="badge">Panchakanya</span>
                                    <span className="badge">Essco</span>
                                    <span className="badge">Hindware</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>Copyright © 2026 Jyoti Suppliers. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;