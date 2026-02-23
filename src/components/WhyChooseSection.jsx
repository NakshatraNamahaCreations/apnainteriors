import styles from "./WhyChooseSection.module.css";
import {
  FaPencilRuler,
  FaLightbulb,
  FaTasks,
} from "react-icons/fa";

export default function WhyChooseSection() {
  return (
    <section className={styles.section}>

      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.content}>

          <span className={styles.subTitle}>WHY CHOOSE US</span>

          <h2>
            Discover Why Clients Trust Our Expertise
          </h2>

          <p className={styles.desc}>
            At Apna Interiors, we combine creativity, craftsmanship, and
            technical excellence to deliver interiors that truly reflect your
            lifestyle. Our commitment to quality, transparency, and timely
            delivery makes us a trusted choice for residential and commercial
            spaces.
          </p>

          <div className={styles.featureList}>

            <div className={styles.feature}>
              <FaPencilRuler />
              <div>
                <h3>Creative Design Strategy</h3>
                <p>
                  We blend aesthetics with functionality to create interiors
                  that are visually stunning and practical for everyday living.
                </p>
              </div>
            </div>

            <div className={styles.feature}>
              <FaLightbulb />
              <div>
                <h3>Tailored Innovative Solutions</h3>
                <p>
                  Every project is customized to your vision, using modern
                  design techniques and smart planning.
                </p>
              </div>
            </div>

            <div className={styles.feature}>
              <FaTasks />
              <div>
                <h3>Efficient Project Delivery</h3>
                <p>
                  From design to execution, we ensure smooth workflows,
                  transparency, and timely completion.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGES */}
        <div className={styles.imageWrapper}>

          <div className={styles.frame}></div>

          <img
            src="/images/image5.png"
            className={styles.imgOne}
            alt="interior"
          />

          <img
            src="/images/image6.png"
            className={styles.imgTwo}
            alt="interior"
          />

        </div>

      </div>

    </section>
  );
}
