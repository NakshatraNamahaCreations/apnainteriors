import styles from "./ServiceGrid.module.css";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    title: "Architecture",
    desc: "Smart and functional architectural planning for modern spaces.",
    image: "/images/icons/architect.png",
  },
  {
    title: "Interior Work",
    desc: "Complete interior solutions for homes and commercial spaces.",
    image: "/images/icons/staircase.png",  
  },
  {
    title: "Construction",
    desc: "From foundation to finish with precision and care.",
    image: "/images/icons/construction-site.png",  
  },
  {
    title: "Painting Services",
    desc: "Premium finishes that add life and color to your space.",
    image: "/images/icons/paint-roller.png",
  },
];

export default function ServiceGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {services.map((item, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.iconBox}>
              <img src={item.image} alt={item.title} />
            </div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            <div className={styles.arrow}>
              <FiArrowUpRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}