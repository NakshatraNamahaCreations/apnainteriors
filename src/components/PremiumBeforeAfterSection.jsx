import styles from "./PremiumBeforeAfterSection.module.css";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import ReactCompareImage from "react-compare-image";

export default function PremiumBeforeAfterSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* LEFT PANEL */}
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className={styles.sub}>Apna Interiors</span>

          <h2>
            Transforming Spaces,
            <br /> Elevating Living.
          </h2>

          <p>
            From concept to completion, we deliver architecture, interior design,
            construction, and finishing services that bring your vision to life
            with precision and craftsmanship.
          </p>

          <div className={styles.stats}>
            <div className={styles.circle}>
              <div className={styles.number}>
                <CountUp end={15} duration={2} />+
              </div>
              <p>Years Experience</p>
            </div>

            <div className={styles.circle}>
              <div className={styles.number}>
                <CountUp end={355} duration={2} />+
              </div>
              <p>Projects Delivered</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE COMPARISON */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ReactCompareImage
            leftImage="/images/interiors3.png"
            rightImage="/images/interiors4.png"
            sliderLineColor="#6a9b8d"
          />
        </motion.div>

      </div>
    </section>
  );
}