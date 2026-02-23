import styles from "./AboutSection.module.css";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";

const images = [
  "/images/image2.png",
  "/images/image1.png",
  "/images/image3.png",
  "/images/image4.png",
];

/* ===============================
   ANIMATION VARIANTS
================================= */

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 80 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

export default function AboutSection() {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((prev) => (prev + 1) % images.length);

  const prev = () =>
    setIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <motion.div
          className={styles.left}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className={styles.contentCard}>
            <span className={styles.subHeading}>ABOUT US</span>

            <h2 className={styles.mainHeading}>
              Designing Interiors That Reflect Your Lifestyle
            </h2>

            <p>
              At Apna Interiors, we believe every space should reflect the
              people who live in it. With years of experience in architecture,
              interior design, and construction, we create environments that
              combine functionality, comfort, and timeless aesthetics. From
              concept planning to final execution, our focus is on delivering
              thoughtful designs that enhance everyday living while bringing
              your vision to life with precision and care.
            </p>

            <motion.button
              
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
                className={styles.consultBtn}>
                          <span className={styles.btnText}>Read More</span>
                          <span className={styles.arrowCircle}>
                            <FiArrowUpRight />
                          </span>
                      
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE SLIDER */}
        <motion.div
          className={styles.right}
          variants={slideRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className={styles.premiumFrame}>

            <div className={styles.blackTape}></div>

            <div className={styles.whiteFrame}>
              <motion.img
                key={images[index]}
                src={images[index]}
                className={styles.mainImage}
                alt=""
                initial={{ opacity: 0.6, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              />

              <span className={styles.corner}></span>
            </div>

            <button className={styles.prev} onClick={prev}>
              <FaArrowLeft />
            </button>

            <button className={styles.next} onClick={next}>
              <FaArrowRight />
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
