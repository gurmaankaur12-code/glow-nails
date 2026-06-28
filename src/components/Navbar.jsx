
import { useState, useEffect } from "react";

import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebook } from "react-icons/fa";
function Navbar() {
  const [active, setActive] = useState("home");

useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY < 400) {
      setActive("home");
    } else if (scrollY < 1200) {
      setActive("services");
    } else if (scrollY < 2000) {
      setActive("gallery");
    } else {
      setActive("contact");
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
   <nav className="navbar container">
      <h2 className="logo">Glow Nails</h2>
<ul className={menuOpen ? "nav-links active" : "nav-links"}>
  
        <li><a href="#home" className={active === "home" ? "active-link" : ""} onClick={() => setMenuOpen(false)}>Home</a></li>
  <li><a href="#services" className={active === "home" ? "active-link" : ""}   onClick={() => setMenuOpen(false)}>Services</a></li>
  
  <li><a href="#gallery"  className={active === "home" ? "active-link" : ""}  onClick={() => setMenuOpen(false)}>Gallery</a></li>
  <li><a href="#contact" className={active === "home" ? "active-link" : ""}    onClick={() => setMenuOpen(false)}>Contact</a></li>
      </ul>
<button
  className="menu-btn"
  onClick={() => setMenuOpen(!menuOpen)}
>
  ☰
</button>
      <button className="btn">Book Now</button>
    </nav>
  );
}

export default Navbar;