import { useEffect, useRef, useState } from "react";
import styles from "./CounterSection.module.css";
import { FaSmile, FaUserTie, FaUsers, FaUserFriends } from "react-icons/fa";

function Counter({ end, suffix = "", label, icon: Icon }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // Detect scroll visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
  }, []);

  // Animate number
  useEffect(() => {
    if (!visible) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [visible, end]);

  return (
    <div className={styles.counterBox} ref={ref}>
      <div className={styles.top}>
        {Icon && <Icon className={styles.icon} />}
        <span className={styles.label}>{label}</span>
      </div>

      <h2 className={styles.number}>
        {count}
        {suffix}
      </h2>
    </div>
  );
}

export default function CounterSection() {
  return (
    <section className={styles.section}>
      <Counter
        end={355}
        suffix="+"
        label="Projects Completed"
        icon={FaSmile}
      />
      <Counter
        end={15}
        suffix="+"
        label="Years of Experience"
        icon={FaUserTie}
      />
      <Counter
        end={500}
        suffix="+"
        label="Happy Clients"
        icon={FaUsers}
      />
      <Counter
        end={25}
        suffix="+"
        label="Expert Team Members"
        icon={FaUserFriends}
      />
    </section>
  );
}