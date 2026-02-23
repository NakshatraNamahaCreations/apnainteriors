import styles from "./ProcessSection.module.css";
import {
  FaUserTie,
  FaDraftingCompass,
  FaTools,
  FaCube
} from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: FaUserTie,
    title: "Consultation",
    desc: "We understand your vision, requirements, budget, and lifestyle needs."
  },
  {
    number: "02",
    icon: FaDraftingCompass,
    title: "Design & Planning",
    desc: "Our team creates detailed layouts, concepts, and material selections."
  },
  {
    number: "03",
    icon: FaTools,
    title: "Execution",
    desc: "Skilled professionals bring the design to life with precision."
  },
  {
    number: "04",
    icon: FaCube,
    title: "Final Handover",
    desc: "We deliver a perfectly finished space ready for you to enjoy."
  }
];

export default function ProcessSection() {
  return (
    <section className={styles.section}>
      
      {/* Background Word */}
      <h1 className={styles.bgText}>Process</h1>

      {/* Header */}
      <div className={styles.header}>
        <span className={styles.subtitle}>Our Process</span>
        <h2 className={styles.title}>How We Bring Your Space to Life</h2>
      </div>

      {/* Steps */}
      <div className={styles.grid}>
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrap}>
                <Icon className={styles.icon} />
              </div>

              <span className={styles.number}>{step.number}</span>

              <h3>{step.title}</h3>
              <p>{step.desc}</p>

              {/* Dotted connector line */}
              {index !== steps.length - 1 && (
                <div className={styles.connector}></div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
}