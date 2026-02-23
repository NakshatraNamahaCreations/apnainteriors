import styles from "./ServicesSection.module.css";
import {
  FaDraftingCompass,
  FaCouch,
  FaHardHat,
} from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  {
    id: "01",
    title: "Architecture",
    icon: <FaDraftingCompass />,
    image: "/images/image5.png",
    desc: "At Apna Interiors, our team of skilled architects is dedicated to designing spaces that not only meet your needs but exceed your expectations.",
  },
  {
    id: "02",
    title: "Interior Work",
    icon: <FaCouch />,
    image: "/images/image6.png",
    desc: "From residential homes to commercial establishments, each project reflects our passion for design and commitment to excellence.",
  },
  {
    id: "03",
    title: "Construction",
    icon: <FaHardHat />,
    image: "/images/image7.png",
    desc: "From foundation to finishing, our expert team ensures every aspect of construction is handled with precision and care.",
  },
  
];

const cardAnim = {
  hidden: { opacity: 0, y: 60 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

export default function ServicesSection() {
  return (
    <section className={styles.servicesSection}>

      <div className={styles.verticalLabel}>SERVICES</div>

      <div className={styles.container}>

        <div className={styles.header}>
          <span className={styles.subTitle}>WHAT WE DO</span>
          <h2 className={styles.title}>
            Designing Your Sanctuary,
            <br /> Tailored to Perfection
          </h2>
        </div>

        <div className={styles.grid}>
          {services.map((item, i) => (
            <motion.div
              key={item.id}
              className={styles.card}
              variants={cardAnim}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
            >
              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} />
              </div>

              <div className={styles.content}>
                <div className={styles.iconBox}>
                  {item.icon}
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                <button className={styles.readMore}>
                  READ MORE
                </button>
              </div>

              <span className={styles.number}>{item.id}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
