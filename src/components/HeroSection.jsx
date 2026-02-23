import styles from "./HeroSection.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const slides = [
 {
  image: "/images/interiors6.png",
  title: "Unlock Your Space’s True Potential",
  desc: "Award-winning interiors with 10 years warranty. Designed to reflect your lifestyle."
},
{
  image: "/images/interiors5.png",
  title: "Crafting Dream Interiors",
  desc: "We create beautiful spaces where comfort, style, and memories come together."
}
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      
      {/* Background Image Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className={styles.bg}
          style={{ backgroundImage: `url(${slides[index].image})` }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Premium Card */}
      <div className={styles.card}>

        <AnimatePresence mode="wait">
          <motion.div key={index}>

            {/* Heading Animation */}
            <motion.h1
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {slides[index].title}
            </motion.h1>

            {/* Paragraph Animation */}
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {slides[index].desc}
            </motion.p>

            {/* Button Animation */}
            <motion.button
              className={styles.button}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              Get a Personal Estimate
              <span className={styles.circle}>
                <FiArrowUpRight />
              </span>
            </motion.button>

          </motion.div>
        </AnimatePresence>

      </div>

      {/* BULLETS */}
      <div className={styles.bullets}>
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === index ? styles.activeBullet : ""}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>

    </section>
  );
}