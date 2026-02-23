import styles from "./TestimonialsSection1.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Karthik Reddy",
    location: "Bengaluru, Karnataka",
    image: "/images/icons/man (4).png",
    text: "The entire process was handled with great professionalism. The team paid attention to every small detail and delivered exactly what we envisioned for our home."
},
  {
    name: "Sneha Kulkarni",
    location: "Bengaluru, Karnataka",
    image: "/images/icons/woman (2).png",
     text: "We loved how the design balanced beauty and practicality. The space feels warm, modern, and perfectly suited for our family lifestyle."
  },

  {
    name: "Vikram Shetty",
     location: "Bengaluru, Karnataka",
    image: "/images/icons/man (4).png",
    text: "From concept to completion, everything was seamless. The team maintained quality and transparency throughout the project."
  },

   {
    name: "Arjun Nair",
    location: "Bengaluru, Karnataka",
    image: "/images/icons/man (4).png",
   text: "What impressed us most was the commitment to timelines and quality. The final outcome exceeded our expectations in every way."
  },
];

export default function TestimonialsSection1() {
  return (
    <section className={styles.section}>
      
      {/* LEFT IMAGE */}
      <div className={styles.left}></div>

      {/* RIGHT SIDE */}
      <div className={styles.right}>
        <div className={styles.inner}>

          <span className={styles.sub}>CLIENTS FEEDBACK</span>

          <h2>
            What our client’s <br />
            have to say
          </h2>

          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            loop={true}
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className={styles.card}>

                  <div className={styles.stars}>
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <p>{item.text}</p>

                  <div className={styles.author}>
                    <img src={item.image} alt="" />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.location}</span>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </div>
    </section>
  );
}