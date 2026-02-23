import styles from "./PremiumServicesSection.module.css";
import { FaArrowUp } from "react-icons/fa";

const services = [
  {
    id: "01",
    title: "Transforming Rooms",
    image: "/images/image1.png",
    desc: "The interior professional worker’s available in the Apna Interiors.",
  },
  {
    id: "02",
    title: "Weaving Dreams",
    image: "/images/image2.png",
    desc: "The interior professional worker’s available in the Apna Interiors.",
  },
  {
    id: "03",
    title: "Interior Decorator",
    image: "/images/image3.png",
    desc: "The interior professional worker’s available in the Apna Interiors.",
  },
];

export default function PremiumServicesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <span>Our Services</span>
          <h2>What we offer for you</h2>
        </div>

        <div className={styles.grid}>
          {services.map((item, index) => (
            <div key={index} className={styles.card}>

              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} />
              </div>

              <div className={styles.content}>
                <span className={styles.number}>{item.id}</span>
                <h3>{item.title}</h3>
                <div className={styles.line}></div>
                <p>{item.desc}</p>
              </div>

              <div className={styles.arrow}>
                <FaArrowUp />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}