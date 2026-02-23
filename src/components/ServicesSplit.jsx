import styles from "./ServicesSplit.module.css";
import { FiArrowUpRight } from "react-icons/fi";

export default function ServicesSplit() {
  return (
    <>
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.wrapper}>

          {/* LEFT IMAGES */}
          <div className={styles.imageSide}>
            <div className={styles.mainImage} >
              <img src="/images/image11.png" alt="Architecture" />
            </div>

            <div className={styles.smallImage}>
              <img src="/images/image5.png" alt="Interior Work" />
            </div>

            {/* <div className={styles.smallImage}>
              <img src="/images/image5.png" alt="Interior Work" />
            </div> */}
          </div>

          {/* RIGHT CONTENT */}
          <div className={styles.contentSide}>
            <span className={styles.number}>03</span>
            
          
            <h2>Decor & Art</h2>

            <p>
           Step into our curated collection and immerse yourself in a world of timeless beauty, where craftsmanship meets creativity and inspiration knows no bounds.
            </p>

          </div>

        </div>

      </div>
    </section>

  <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.wrapper}>

          {/* LEFT IMAGES */}
          <div className={styles.contentSide}>
            
<span className={styles.number}>04</span>
            <h3>Construction Services</h3>
            <br />
            <h2>Transforming Spaces into Dream Homes</h2>

            <p>
             We specialize in bringing your dream home to life. From laying the foundation to erecting the walls, our expert team ensures every aspect of your construction project is handled with precision and care.
            </p>
          </div>

          {/* RIGHT CONTENT */}
          <div className={styles.imageSide}>
           <div className={styles.mainImage} >
              <img src="/images/image7.png" alt="Architecture" />
            </div>

            <div className={styles.smallImage2}>
              <img src="/images/image14.png" alt="Interior Work" />
            </div>

          </div>

        </div>

      </div>
    </section>
    

     <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.wrapper}>

          {/* LEFT IMAGES */}
          <div className={styles.imageSide}>
            <div className={styles.mainImage} >
              <img src="/images/image15.png" alt="Architecture" />
            </div>

            <div className={styles.smallImage}>
              <img src="/images/image16.png" alt="Interior Work" />
            </div>

            {/* <div className={styles.smallImage}>
              <img src="/images/image5.png" alt="Interior Work" />
            </div> */}
          </div>

          {/* RIGHT CONTENT */}
          <div className={styles.contentSide}>
            <span className={styles.number}>05</span>
            <h3>Painting Expertise</h3>
            <br />
          
            <h2>Adding Color to Your World</h2>
 
            <p>
           Our skilled painters use top-quality materials and techniques to breathe new life into your space. Whether it's a bold statement wall or a subtle touch of elegance, we meticulously apply each stroke to achieve perfection.
            </p>

          </div>

        </div>

      </div>
    </section>
    
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.wrapper}>

          {/* LEFT IMAGES */}
          <div className={styles.contentSide}>
            
<span className={styles.number}>06</span>
            {/* <h3>Construction Services</h3>
            <br /> */}
            <h2>We offer a curated selection of premium paints from renowned brands.</h2>

            <p>
             We're not just about creating beautiful spaces. We're also your one-stop destination for all your hardware needs. From premium paint brushes to high-quality rollers, we offer a wide range of top-notch materials to ensure your house painting project is a success. Trust us for both exceptional design solutions and reliable hardware supplies.
            </p>
          </div>

          {/* RIGHT CONTENT */}
          <div className={styles.imageSide}>
           <div className={styles.mainImage}  >
              <img src="/images/image18.png" alt="Architecture" />
            </div>

            <div className={styles.smallImage2}>
              <img src="/images/image17.png" alt="Interior Work" />
            </div>

          </div>

        </div>

      </div>
    </section>

    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.wrapper}>

          {/* LEFT IMAGES */}
          <div className={styles.imageSide}>
            <div className={styles.mainImage} >
              <img src="/images/image13.png" alt="Architecture" />
            </div>

            {/* <div className={styles.smallImage}>
              <img src="/images/image13.png" alt="Interior Work" />
            </div> */}

          </div>

          {/* RIGHT CONTENT */}
          <div className={styles.contentSide} style={{width:""}}>
            <span className={styles.number}>07</span>
            
          
            <h2>Your premier destination for stunning home renovations and high-quality tools to bring your design dreams to life.</h2>
 
            <p>
          Transform your living space into a sanctuary of style and comfort with us. Our dedicated team of experts specializes in comprehensive home renovations, offering personalized solutions tailored to your unique vision and lifestyle. From concept to completion, we guide you through every step of the process, ensuring impeccable craftsmanship and attention to detail.
          </p>

          </div>

        </div>

      </div>
    </section>
    
    </>
  );
}