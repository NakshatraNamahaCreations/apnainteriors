import { useState } from "react";
import styles from "./TestimonialSection.module.css";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    text: "We loved how the design balanced beauty and practicality. The space feels warm, modern, and perfectly suited for our family lifestyle.",
    name: "Sneha Kulkarni",
    location: "Bengaluru, Karnataka",
    image: "/images/icons/woman (2).png"
  },
  {
    text: "Professional execution and smooth coordination. The team truly understands luxury interiors.",
    name: "Rahul Mehta",
    location: "Mumbai, Maharashtra",
    image: "/images/icons/man (4).png"
  },
  {
    text: "Amazing experience from start to finish. They exceeded expectations in every way.",
    name: "Ananya Sharma",
    location: "Hyderabad, Telangana",
    image: "/images/icons/woman (2).png"
  }
];

const clients = [
  {
    white: "/images/client1.png",
    color: "/images/client1.png"
  },
  {
    white: "/images/client2.png",
    color: "/images/client2.png"
  },
  {
   white: "/images/client3.png",
    color: "/images/client3.png"
  },
  {
    white: "/images/client4.png",
    color: "/images/client4.png"
  },
  // {
  //  white: "/images/client1.png",
  //   color: "/images/client1.png"
  // }
];

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* LEFT CONTENT */}
        <div className={styles.left}>
          <h2>Hear from clients.</h2>

          <p>
            We create timeless spaces that combine luxury,
            functionality and elegance.
          </p>

          <div className={styles.ratingBlock}>
            <h3>4.82</h3>
            <div className={styles.ratingStars}>
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <span>2,488 Ratings</span>
          </div>
        </div>

        {/* RIGHT SLIDER */}
        <div className={styles.right}>
          <button className={styles.prev} onClick={prevSlide}>
            <FiChevronLeft />
          </button>

          <div className={styles.card}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <p className={styles.text}>
              {testimonials[index].text}
            </p>

            <div className={styles.author}>
              <img
                src={testimonials[index].image}
                alt={testimonials[index].name}
                className={styles.avatar}
              />
              <div>
                <h4>{testimonials[index].name}</h4>
                <span>{testimonials[index].location}</span>
              </div>
            </div>
          </div>

          <button className={styles.next} onClick={nextSlide}>
            <FiChevronRight />
          </button>
        </div>

      </div>

      {/* CLIENT LOGO SLIDER */}
      <div className={styles.logoWrapper}>
        <div className={styles.logoTrack}>
          {[...clients, ...clients].map((client, i) => (
            <div key={i} className={styles.logoItem}>
              <img src={client.white} className={styles.whiteLogo} />
              <img src={client.color} className={styles.colorLogo} />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}