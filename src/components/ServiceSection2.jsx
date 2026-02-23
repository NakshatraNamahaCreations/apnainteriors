import styles from "./ServiceSection2.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

export default function ServiceSection2() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // wait for refs before initializing swiper
  useEffect(() => {
    setMounted(true);
  }, []);

  const services = [
    {
      img: "/images/interiors5.png",
      title: "Transforming Rooms",
      number: "01",
    },
    {
      img: "/images/image3.png",
      title: "Weaving Dreams",
      number: "02",
    },
    {
      img: "/images/image2.png",
      title: "Interior Decorator",
      number: "03",
    },
    {
      img: "/images/image4.png",
      title: "Professional Interior",
      number: "04",
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        {/* LEFT CONTENT */}
        <div className={styles.left}>
          <span className={styles.sub}>Since 1986</span>

          <h2>
            Different case,<br />
            need different<br />
            services.
          </h2>

          <p>
            Lorem ipsum dolor sit amet consectetur elit venenatis dolor sit amet.
          </p>

          <div className={styles.navigation}>
            <button ref={prevRef} className={`${styles.navBtn} ${styles.prev}`}>
              <FaArrowLeft />
            </button>

            <button ref={nextRef} className={`${styles.navBtn} ${styles.next}`}>
              <FaArrowRight />
            </button>
          </div>
        </div>

        {/* RIGHT CAROUSEL */}
        <div className={styles.right}>
          {mounted && (
            <Swiper
              modules={[Navigation]}
              slidesPerView={2}
              spaceBetween={40}
              loop={true}
              speed={900}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              breakpoints={{
                0: { slidesPerView: 1 },
                900: { slidesPerView: 2 },
              }}
            >
              {services.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className={styles.card}>
                    <img src={item.img} alt={item.title} />

                    <div className={styles.overlay}></div>

                    <span className={styles.number}>{item.number}</span>

                    <div className={styles.bottomContent}>
                      <h3>{item.title}</h3>

                      <div className={styles.arrowBtn}>
                        <FiArrowUpRight />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </div>
    </section>
  );
}