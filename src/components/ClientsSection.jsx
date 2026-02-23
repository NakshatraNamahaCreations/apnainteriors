import styles from "./ClientsSection.module.css";

const clients = [
  "/images/client1.png",
  "/images/client2.png",
  "/images/client3.png",
  "/images/client4.png",
 
];

export default function ClientsSection() {
  return (
    <section className={styles.clientsSection}>

      {/* RIGHT VERTICAL LABEL */}
      <div className={styles.verticalLabel}>CLIENTS</div>

      <div className={styles.container}>

        {/* HEADER */}
        <div className={styles.sectionHeader}>
          <h2>Our Clients</h2>
        </div>

        {/* GRID */}
        <div className={styles.grid}>
          {clients.map((logo, index) => (
            <div key={index} className={styles.clientCard}>
              <img src={logo} alt="client" />

              <div className={styles.overlay}>
                <button>View More</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
