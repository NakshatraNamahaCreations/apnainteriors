import styles from "./ContactInfoGrid.module.css";
import { FiPhone, FiMail, FiMapPin, FiArrowUpRight } from "react-icons/fi";

const contactInfo = [
  {
    title: "Call Us",
    desc: (
      <>
        +91 81236 36606 <br />
        +91 98454 25537 <br />
        +91 98452 41908
      </>
    ),
    icon: <FiPhone size={28} />,
  },
  {
    title: "Email Us",
    desc: (
      <>
        sohail6448@gmail.com <br />
        info@apnainteriors.in
      </>
    ),
    icon: <FiMail size={28} />,
  },
  {
    title: "Visit Us",
    desc: (
      <>
        Shop No. 2 & 3, #104/1, Kogilu, <br />
        Bellahalli Circle, Yelahanka, <br />
        Bangalore - 560064
      </>
    ),
    icon: <FiMapPin size={28} />,
  },
];

export default function ContactInfoGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {contactInfo.map((item, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.iconBox}>{item.icon}</div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            {/* Keep Arrow */}
            <div className={styles.arrow}>
              <FiArrowUpRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}