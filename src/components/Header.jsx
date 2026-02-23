import styles from "./Header.module.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const scrollHandler = () => {
      setSticky(window.scrollY > 80);
    };

    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <header className={`${styles.header} ${sticky ? styles.sticky : ""}`}>

      {/* ================= NAVBAR ================= */}
      <div className={styles.navbarWrapper}>
        <div className={styles.navbar}>
          <div className={styles.navInner}>

            {/* LOGO */}
            <div className={styles.logoArea}>
              <Link to="/">
                <img src="/images/logo12.png" alt="logo" />
              </Link>
            </div>

            {/* MENU */}
            <ul className={styles.navMenu}>
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/about">About Us</Link>
              </li>

              <li>
                <Link to="/services">Services</Link>
              </li>

              <li>
                <Link to="/projects">Projects</Link>
              </li>

              <li>
                <Link to="/blog">Blog</Link>
              </li>

              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>

            {/* RIGHT SIDE */}
            <div className={styles.navRight}>
              <Link to="/contact">
                <button className={styles.ctaBtn}>
                  GET IN TOUCH
                </button>
              </Link>
            </div>

          </div>
        </div>
      </div>

    </header>
  );
}
