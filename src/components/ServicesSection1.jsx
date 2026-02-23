import styles from "./ServicesSection1.module.css";
import {
  FaDraftingCompass,
  FaCouch,
  FaBuilding,
  FaHome
} from "react-icons/fa";

const services = [
  {
    id: "01",
    title: "Painting Expertise",
    iconImage: "/images/icons/paint-roller.png",
    image: "/images/image9.png",
  },
  {
    id: "02",
    title: "Interior Design",
    iconImage: "/images/icons/staircase.png",
    image: "/images/image4.png",
  },
  {
    id: "03",
    title: "Hospitality",
    iconImage: "/images/icons/room-service.png",
    image: "/images/image2.png",
  },
  {
    id: "04",
    title: "Architecture",
    iconImage: "/images/icons/architect.png",
    image: "/images/image10.png",
  },
];


export default function ServicesSection1() {
  return (
    <section className={styles.servicesSection}>

      {/* HEADER */}
    <div className={styles.header}>
  <span className={styles.subTitle}>PORTFOLIO</span>
  <h2>Selected Projects From Our Design Studio</h2>
</div>


      {/* GRID */}
      <div className={styles.servicesGrid}>
        {services.map((service, index) => (
          <div
            key={index}
            className={styles.serviceCard}
            style={{ backgroundImage: `url(${service.image})` }}
          >
            {/* overlay */}
            <div className={styles.overlay}></div>

            {/* BIG NUMBER */}
            <span className={styles.number}>{service.id}</span>

            {/* bottom content */}
            <div className={styles.content}>
             <div className={styles.icon}>
  <img src={service.iconImage} alt={service.title} />
</div>

              <h4>{service.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
