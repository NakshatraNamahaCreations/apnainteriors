import styles from "./IndustrialAbout.module.css";
import {
  FaCheckCircle,
  FaUsers,
  FaAward,
  FaLayerGroup,
  FaHammer,
  FaDraftingCompass,
  FaBuilding,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { useEffect, useState } from "react";

function Counter({ end }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end]);

  return count;
}

export default function IndustrialAbout() {
  return (
    <section className={styles.section}>

      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.left}>
          {/* <span className={styles.tag}>ABOUT US</span> */}

          <h2 className={styles.heading}>
            Crafting Dream Interiors, <br />
            One Detail at a Time
          </h2>

          <p className={styles.desc}>
            At Apna Interiors, we understand your home is more than a structure —
            it’s a space where life happens. With passion, creativity, and
            precision, we design interiors that inspire comfort and elegance.
          </p>

          <div className={styles.features}>
            <div><FaCheckCircle /> Client-Centric Approach</div>
            <div><FaCheckCircle /> Transparent Execution</div>
            <div><FaCheckCircle /> Modern Interior Concepts</div>
            <div><FaCheckCircle /> Quality Craftsmanship</div>
          </div>

          {/* <button className={styles.ctaBtn}>
            <span>Work With Us</span>
            <span className={styles.icon}>
              <FiArrowUpRight />
            </span>
          </button> */}
        </div>

        {/* RIGHT IMAGE */}
        <div className={styles.right}>
          <img src="/images/interiors5.png" alt="interior" />

          {/* <div className={styles.floatingCard}>
            <div className={styles.iconGroup}>
              <span><FaHammer /></span>
              <span><FaDraftingCompass /></span>
              <span><FaBuilding /></span>
            </div>

          </div> */}
        </div>
      </div>

      {/* COUNTERS */}
      <div className={styles.counterGrid}>

        <div className={styles.counterCard}>
          <FaUsers />
          <h3><Counter end={557} />+</h3>
          <p>Clients Believe Us</p>
        </div>

        <div className={styles.counterCard}>
          <FaLayerGroup />
          <h3><Counter end={888} />+</h3>
          <p>Projects Done</p>
        </div>

        <div className={styles.counterCard}>
          <FaAward />
          <h3><Counter end={1808} />+</h3>
          <p>Products Delivered</p>
        </div>

        <div className={styles.counterCard}>
          <FaBuilding />
          <h3><Counter end={355} />+</h3>
          <p>Rewards Received</p>
        </div>

      </div>

    </section>
  );
}
