import styles from "./ContactSection1.module.css";
import { motion } from "framer-motion";

export default function ContactSection1() {
  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>
          <span className={styles.subtitle}>Contact Us</span>
          <h2>
            Happy to answer <br /> all your questions
          </h2>
          <p>
            Have a project in mind? Let’s discuss how we can transform
            your space into something beautiful and functional.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          className={styles.formWrapper}
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Send a Message</h3>

          <form className={styles.form}>
            <textarea placeholder="Message" rows="4" />

            <div className={styles.row}>
              <input type="text" placeholder="Your Name *" />
              <input type="email" placeholder="Your Email *" />
            </div>

            <div className={styles.row}>
              <input type="text" placeholder="Your Phone *" />
              <input type="text" placeholder="Subject" />
            </div>

            <div className={styles.checkbox}>
              <input type="checkbox" id="save" />
              <label htmlFor="save">
                Save my details for next time
              </label>
            </div>

            <button type="submit" className={styles.button}>
              Submit Now →
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}