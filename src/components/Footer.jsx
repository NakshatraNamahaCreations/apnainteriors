  import { Link } from "react-router-dom";
  import styles from "./Footer.module.css";
  import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
  } from "react-icons/fa";

  export default function Footer() {
    return (
      <footer className={styles.footer}>

        <div className={styles.overlay}></div>

        <div className={styles.container}>

          {/* COLUMN 1 — ABOUT */}
          <div className={styles.column}>
            <div className={styles.logo}>
    <img src="/images/logo12.png" alt="Apna Interiors Logo" />
  </div>


            <p className={styles.aboutText}>
            At Apna Interiors, we design and build stylish, comfortable, and functional spaces that truly feel like home.
            </p>

            <ul className={styles.contactList}>
              
              <li><FaPhoneAlt /> +91 8123636606</li>
              <li><FaPhoneAlt /> +91 9845425537</li>
              <li><FaPhoneAlt /> +91 9845241908</li>
              <li><FaEnvelope /> sohail6448@gmail.com</li>
              <li><FaEnvelope /> info@apnainteriors.in</li>
            </ul>
          </div>

          {/* COLUMN 2 — TAGS + WORKS */}
          <div className={styles.column}>
            <h4>Popular Services</h4>

            <div className={styles.tags}>
              <span>Architecture</span>
              <span>Interior Design</span>
              <span>Construction</span>
              <span>Painting</span>
              <span>Renovation</span>
            </div>
              <br />
            <h4 className={styles.mt}>Recent Projects</h4>

            <div className={styles.gallery}>
              <img src="/images/image5.png" alt="Interior Project" />
              <img src="/images/image6.png" alt="Interior Project" />
              <img src="/images/image7.png" alt="Interior Project" />
              <img src="/images/image8.png" alt="Interior Project" />
            </div>
          </div>

          {/* COLUMN 3 — RECENT NEWS */}
          <div className={styles.column}>
            <h4>Latest Updates</h4>

            <div className={styles.newsItem}>
              <img src="/images/image5.png" alt="" />
              <div>
                <p>Modern interior design ideas for contemporary homes</p>
                <span>Oct 12, 2025</span>
              </div>
            </div>

            <div className={styles.newsItem}>
              <img src="/images/image6.png" alt="" />
              <div>
                <p>How smart interior planning improves space and comfort</p>
                <span>Sep 20, 2025</span>
              </div>
            </div>
          </div>

          {/* COLUMN 4 — CONTACT FORM */}
          <div className={styles.column}>
            <h4>Send Us Message</h4>

            <form className={styles.footerForm}>
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email*" />
              <textarea placeholder="Message*" rows="3"></textarea>

              <button type="submit">Send Message</button>
            </form>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className={styles.footerBottom}>
          <p>
            © {new Date().getFullYear()} Apna Interiors. All Rights Reserved.
          </p>

          <div className={styles.footerNav}>
  <Link to="/">Home</Link>
  <Link to="/about-us">About</Link>
  <Link to="/services">Services</Link>
  <Link to="/contact-us">Contact</Link>
</div>
        </div>

      </footer>
    );
  }
