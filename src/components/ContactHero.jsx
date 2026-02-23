import styles from "./AboutHero.module.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ContactHero() {
  return (
    <section className={styles.aboutHero}>
      
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <motion.div
          className={styles.card}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1>Let’s Create Your Dream Space</h1>

          <p>
            Get in touch with Apna Interiors to discuss your vision. 
            We’re here to transform your ideas into beautifully designed spaces.
          </p>

          <div className={styles.breadcrumbs}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}