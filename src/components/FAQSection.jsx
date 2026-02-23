import { useState } from "react";
import styles from "./FAQSection.module.css";
import { FiChevronDown } from "react-icons/fi";

const faqData = [
  {
    question: "What services does Apna Interiors offer?",
    answer:
      "Apna Interiors provides complete interior and construction solutions including architectural design, residential and commercial interior work, construction services, painting, and space renovation. Our team manages projects from concept design to final execution."
  },
  {
    question: "Do you provide end-to-end interior design services?",
    answer:
      "Yes. Apna Interiors offers complete interior solutions starting from design planning, material selection, space optimization, execution, and final finishing. We ensure every detail reflects the client’s lifestyle and functional needs."
  },
  {
    question: "Can Apna Interiors handle both residential and commercial projects?",
    answer:
      "Absolutely. We work on residential homes, apartments, villas, offices, hospitality spaces, and commercial establishments. Each project is designed to balance aesthetics, comfort, and practicality."
  },
  {
    question: "How long does an interior project usually take to complete?",
    answer:
      "Project timelines depend on the size of the space, design complexity, and scope of work. Typically, interior projects may take between 4 to 10 weeks after design approval and material finalization."
  },
  {
    question: "Do you provide customization based on client requirements?",
    answer:
      "Yes. Every project at Apna Interiors is designed based on client preferences, lifestyle, and space requirements. We work closely with clients to ensure the final outcome matches their expectations."
  },
  {
    question: "What makes Apna Interiors different from other interior companies?",
    answer:
      "Apna Interiors focuses on quality workmanship, modern design concepts, premium materials, and attention to detail. Our goal is to create interiors that offer comfort, durability, and a design style that truly feels like home."
  }
];


export default function FAQSection() {
  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <span className={styles.subHeading}>FAQ</span>
        <h2 className={styles.heading}>
          Frequently Asked Questions
        </h2>

        <div className={styles.faqWrapper}>
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${
                active === index ? styles.active : ""
              }`}
            >
              <div
                className={styles.question}
                onClick={() => toggleFAQ(index)}
              >
                <h3>{faq.question}</h3>
                <span className={styles.icon}>
                  <FiChevronDown />
                </span>
              </div>

              <div className={styles.answer}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
