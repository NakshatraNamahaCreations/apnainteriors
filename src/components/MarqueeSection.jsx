import styles from "./MarqueeSection.module.css";

export default function MarqueeSection() {
  const items = [
    "Master Bedroom",
    "Living Room",
    "Kitchen",
    "Best Gallery",
  ];

  return (
    <section className={styles.section}>
      <div className={styles.marquee}>
        <div className={styles.track}>
          {[...items, ...items].map((text, index) => (
            <div key={index} className={styles.item}>
              <h2>{text}</h2>
              <span>+</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}