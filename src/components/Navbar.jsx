import styles from "./Navbar.module.css";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaBars,
  FaTimes
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // 🔥 Lock body scroll when popup opens
  useEffect(() => {
    document.body.style.overflow = popupOpen ? "hidden" : "auto";
  }, [popupOpen]);

  return (
    <>
      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.socialIcons}>
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
          </div>

          <div className={styles.contactInfo}>
            <div className={styles.infoItem}>
              <FaEnvelope />
              <div>
                <small>Email Us</small>
                <p>info@apnainteriors.in</p>
              </div>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.infoItem}>
              <FaPhoneAlt />
              <div>
                <small>Call Anytime</small>
                <p>+91 8123636606</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header className={styles.navbar}>
        <div className={styles.container}>
          {/* LOGO */}
          <div className={styles.logoArea}>
            <NavLink to="/" onClick={closeMenu}>
              <img src="/images/logo12.png" alt="logo" />
            </NavLink>
          </div>

          {/* MENU */}
          <ul className={`${styles.menu} ${menuOpen ? styles.showMenu : ""}`}>
            {[
              { path: "/", label: "Home" },
              { path: "/about-us", label: "About" },
              { path: "/services", label: "Services" },
              { path: "/projects", label: "Projects" },
              { path: "/contact-us", label: "Contact" },
            ].map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive
                      ? `${styles.navLink} ${styles.active}`
                      : styles.navLink
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* RIGHT SIDE */}
          <div className={styles.rightActions}>
            <button
              className={styles.consultBtn}
              onClick={() => setPopupOpen(true)}
            >
              <span className={styles.btnText}>GET IN TOUCH</span>
              <span className={styles.arrowCircle}>
                <FiArrowUpRight />
              </span>
            </button>

            <div
              className={styles.burger}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </div>
          </div>
        </div>
      </header>
            {menuOpen && <div className={styles.menuOverlay} onClick={closeMenu}></div>}
      {/* POPUP MODAL (Moved Outside Header) */}
      <AnimatePresence>
        {popupOpen && (
          <div
            className={styles.popupOverlay}
            onClick={() => setPopupOpen(false)}
          >
            <motion.div
              className={styles.popup}
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 80, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.popupHeader}>
                <h2>Let’s Discuss Your Project</h2>
                <button
                  className={styles.closeBtn}
                  onClick={() => setPopupOpen(false)}
                >
                  ✕
                </button>
              </div>

              <form className={styles.popupForm}>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <input type="text" placeholder="Phone Number" required />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  required
                ></textarea>

                <button type="submit" className={styles.submitBtn}>
                  Submit 
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}