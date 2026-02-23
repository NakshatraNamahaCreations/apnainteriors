import styles from "./AboutHero.module.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AboutHero() {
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
          <h1>About Our Company</h1>

          <p>
            At Apna Interiors, we design spaces that reflect personality,
            elevate comfort, and bring timeless elegance into everyday living.
          </p>

          <div className={styles.breadcrumbs}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}