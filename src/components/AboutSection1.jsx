import styles from "./AboutSection1.module.css";

export default function AboutSection1() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>

          {/* Split Image Layout */}
          <div className={styles.imageSplit}>
            <div className={styles.largeImage}>
              <img src="/images/image4.png" alt="about" />
            </div>
            <div className={styles.smallImage}>
              <img src="/images/image4.png" alt="about" />
            </div>
          </div>

          {/* Premium Floating Badge */}
          <div className={styles.badge}>
            <h2>100<span>%</span></h2>
            <p>Satisfaction Guarantee</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        {/* RIGHT SIDE */}
<div className={styles.right}>
  <span className={styles.subtitle}>15+ Years Experience</span>

  <h2 className={styles.title}>
    Crafting Dream Interiors,
    <br /> One Detail at a Time.
  </h2>

  <p className={styles.desc}>
    At Apna Interiors, we believe your home is more than just a structure.
    It’s a sanctuary where memories are made and life unfolds beautifully.
  </p>

  <ul className={styles.features}>
    <li>Award Winning Designs</li>
    <li>Exclusive 10 Years Warranty</li>
    <li>Complete End-to-End Solutions</li>
  </ul>
</div>
      </div>
    </section>
  );
}

/* SVG Animated Progress */
function ProgressCircle({ percent, label }) {
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className={styles.progressBox}>
      <svg width="140" height="140">
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="#e5f0ed"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="#6a9b8d"
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div className={styles.percent}>{percent}%</div>
      <p>{label}</p>
    </div>
  );
}