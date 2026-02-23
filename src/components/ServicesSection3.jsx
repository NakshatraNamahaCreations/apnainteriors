import styles from "./ServicesSection3.module.css";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    id: "01",
    title: "Architecture",
    image: "/images/image11.png",
    desc: "As the cornerstone of every breathtaking space, architecture sets the stage for elegance, functionality, and innovation."
  },
  {
    id: "02",
    title: "Interior Work",
    image: "/images/image5.png",
    desc: "Dive into our portfolio of interior work and discover how we've transformed ordinary rooms into extraordinary living spaces."
  },
  {
    id: "03",
    title: "Renovation",
    image: "/images/image13.png",
    desc: "As the cornerstone of every breathtaking space, architecture sets the stage for elegance, functionality, and innovation."
  }
];

export default function ServicesSection3() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <span className={styles.subTitle}>Our Expertise</span>
          <h2>Premium Interior Services</h2>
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
                <p>{item.desc}</p>
              </div>

              {/* <div className={styles.arrow}>
                <FiArrowUpRight />
              </div> */}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}