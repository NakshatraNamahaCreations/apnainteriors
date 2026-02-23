import styles from "./HeroBanner.module.css";
import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const slides = [
  {
    title: "TIMELESS INTERIOR CONCEPTS",
    subtitle: "Smart Living",
    desc: "Designing elegant interiors that combine functionality, comfort, and refined aesthetics for modern lifestyles.",
    image: "/images/interiors5.png",
  },
  {
    title: "CONTEMPORARY HOME SPACES",
    subtitle: "Modern Craft",
    desc: "Carefully crafted interiors using premium materials, balanced lighting, and thoughtful layouts for lasting impressions.",
    image: "/images/interiors1.png",
  },
  {
    title: "BESPOKE INTERIOR DESIGN",
    subtitle: "Creative Vision",
    desc: "Transforming ideas into beautiful living environments with personalized design concepts and seamless execution.",
   image: "/images/interiors5.png",
  },
  
];

export default function HeroBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () =>
    setActive((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setActive((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );

  return (
    <section className={styles.heroSection}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`${styles.heroSlide} ${
            i === active ? styles.active : ""
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className={styles.overlay}></div>
          <div className={styles.tiltOverlay}></div>

          <div className={styles.heroContent}>
            <span className={styles.subtitle}>{slide.subtitle}</span>

            <h1 className={styles.title}>{slide.title}</h1>

            {/* OUTLINE TEXT */}
            <h2 className={styles.outlineTitle}>
              {slide.subtitle}
            </h2>

            <p className={styles.description}>{slide.desc}</p>

            <button className={styles.heroBtn}>
              READ MORE
            </button>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button className={styles.leftArrow} onClick={prevSlide}>
        <FaArrowLeft />
      </button>

      <button className={styles.rightArrow} onClick={nextSlide}>
        <FaArrowRight />
      </button>

      {/* Dots */}
      <div className={styles.dots}>
        {slides.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${
              i === active ? styles.activeDot : ""
            }`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
