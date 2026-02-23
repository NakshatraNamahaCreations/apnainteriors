import styles from "./ProjectsSection.module.css";

const projects = [
  {
    image: "/images/image21.png",
    title: "Richard Rayan Home, Mysore",
  },
  {
     image: "/images/image22.png",
    title: "John Wages Home, Bangalore",
  },
  {
    image: "/images/image23.png",
    title: "Anitha Ramesh, Bangalore",
  },
  {
    image: "/images/image24.png",
    title: "Murali Priyanka, Bangalore",
  },
];

export default function  ProjectsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {projects.map((item, index) => (
          <div key={index} className={styles.card}>
            <img src={item.image} alt={item.title} />

            <div className={styles.tag}>
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}