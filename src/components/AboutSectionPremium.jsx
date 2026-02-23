import styles from "./AboutSectionPremium.module.css";

export default function AboutSectionPremium() {
  return (
    <section className={styles.aboutSection}>

      <div className={styles.container}>

        {/* LEFT IMAGES */}
        <div className={styles.imageWrapper}>

          <div className={styles.borderBox}></div>

          <img
            src="/images/image4.png"
            alt="about"
            className={styles.imgOne}
          />

          <img
           src="/images/image9.png"
            alt="about"
            className={styles.imgTwo}
          />

        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.content}>

          <span className={styles.subTitle}>ABOUT US</span>

          <h2>
            Crafting Dream Interiors, One Detail at a Time.
          </h2>

          <p>
            At Apna Interiors, we understand that your home is more than just
            a physical structure — it’s a sanctuary where memories are made,
            dreams are nurtured, and lives unfold. With a passion for interior
            design and a commitment to excellence, we create spaces that inspire,
            rejuvenate, and reflect your personality.
          </p>

          {/* EXPERIENCE BOX */}
          <div className={styles.experienceBox}>
            <div className={styles.years}>15</div>
            <div>
              <h4>Years</h4>
              <h4>Of Experience</h4>
            </div>
          </div>

          {/* <button className={styles.btn}>Read More</button> */}

        </div>

      </div>
    </section>
  );
}
