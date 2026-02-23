import styles from "./OfferSection.module.css";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  {
    title: "Architecture",
    image: "/images/image5.png",
    heading: "Innovative Architectural Design Solutions.",
    desc: "At Apna Interiors, our team of skilled architects is dedicated to designing spaces that not only meet your needs but exceed your expectations.",
  },
  {
    title: "Interior Work",
    image: "/images/image6.png",
    heading: "Transforming Spaces with Elegant Interiors.",
    desc: "From residential homes to commercial establishments, each project reflects our passion for design and commitment to excellence.",
  },
  {
    title: "Construction",
    image: "/images/image7.png",
    heading: "Precision Construction & Quality Execution.",
    desc: "From foundation to finishing, our expert team ensures every aspect of construction is handled with precision and care.",
  },
  {
    title: "Painting Expertise",
    image: "/images/image8.png",
    heading: "Professional Painting That Revitalizes Your Space.",
    desc: "Our skilled painters use top-quality materials and techniques to breathe new life into your space.",
  },
];

export default function OfferSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span>Our Services</span>
          <h2>What Can We Offer</h2>
        </div>

        <div className={styles.contentWrapper}>
          
          {/* LEFT TABS */}
          <div className={styles.tabs}>
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`${styles.tabBtn} ${
                  activeTab === index ? styles.active : ""
                }`}
                onClick={() => setActiveTab(index)}
              >
                {tab.title}
                <span className={styles.icon}>
                  <FiArrowUpRight />
                </span>
              </button>
            ))}
          </div>

          {/* CENTER IMAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tabs[activeTab].image}
              className={styles.imageBox}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.5 }}
            >
              <img src={tabs[activeTab].image} alt={tabs[activeTab].title} />
            </motion.div>
          </AnimatePresence>

          {/* RIGHT CONTENT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tabs[activeTab].heading}
              className={styles.textContent}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
            >
              <h3>{tabs[activeTab].heading}</h3>

              <p>{tabs[activeTab].desc}</p>

              <ul>
                <li>Experienced & skilled professionals</li>
                <li>Commitment to quality and excellence</li>
                <li>Timely project completion</li>
                <li>Customized design & execution</li>
              </ul>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}