import styles from "./AboutHero.module.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ServicesHero() {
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
          <h1>Interior Design Services</h1>

          <p>
            From concept to completion, we create functional and elegant spaces tailored to your lifestyle.
          </p>

          <div className={styles.breadcrumbs}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}