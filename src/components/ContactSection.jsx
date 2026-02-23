import styles from "./ContactSection.module.css";
import { FiArrowUpRight } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section className={styles.section}>

      <div className={styles.overlay}></div>

      <div className={styles.container}>

        <div className={styles.formArea}>

          <div className={styles.titleBox}>
            <h2 className={styles.heading}>
              Contact Us
            </h2>
          </div>

          <form className={styles.formGrid}>
            <input placeholder="Name" />
            <input placeholder="Email" />
            <input placeholder="Phone" />
            
             <select>
              <option>Select Service</option>
              <option>Architecture</option>
              <option>Interior Design</option>
              <option>Construction</option>
              <option>Renovation</option>
              <option>Space Planning</option>
            </select>

            <textarea
              placeholder="Tell us about your project"
              rows="4"
            />

            <button className={styles.submitBtn}>
              SUBMIT NOW
              <span><FiArrowUpRight /></span>
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
