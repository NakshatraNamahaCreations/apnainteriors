import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import styles from "./PortfolioSlider.module.css";

const projects = [
  {
    img: "/images/image1.png",
    category: "Commercial",
    title: "Modern Workspace",
    size: "short",
  },
  {
    img: "/images/image2.png",
    category: "Hospitality",
    title: "Elegant Interiors",
    size: "tall",
  },
  {
    img: "/images/image3.png",
    category: "Residential",
    title: "Luxury Living",
    size: "short",
  },
  {
    img: "/images/image4.png",
    category: "Interior Design",
    title: "Contemporary Concept",
    size: "tall",
  },
];

export default function PortfolioAltSlider() {
  return (
    <section className={styles.section}>
      <Swiper
        modules={[Autoplay]}
        loop={true}
        speed={6000}
        allowTouchMove={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 15 },
          480: { slidesPerView: 1, spaceBetween: 15 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          992: { slidesPerView: 3, spaceBetween: 25 },
          1200: { slidesPerView: 4, spaceBetween: 30 },
        }}
      >
        {projects.map((item, index) => (
          <SwiperSlide key={index}>
            <div className={`${styles.card} ${styles[item.size]}`}>
              <img src={item.img} alt={item.title} />
              <div className={styles.hoverContent}>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}