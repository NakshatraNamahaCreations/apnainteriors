import styles from "./OurTeam.module.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";

const teamData = [
  {
    name: "Mitchell Scott",
    role: "Exhibition Designer",
    image: "/images/team1.png"
  },
  {
    name: "Jones Miller",
    role: "Production Designer",
    image: "/images/team2.png"
  },
  {
    name: "Davis Brown",
    role: "Color Consultant",
    image: "/images/team3.png"
  }
];

export default function OurTeam() {
  return (
    <section className={styles.teamSection}>
      <div className={styles.container}>

        <div className={styles.heading}>
          <h2>Meet Our Experts</h2>
        </div>

        <div className={styles.grid}>
          {teamData.map((member, index) => (
            <div key={index} className={styles.card}>
              
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} />

                {/* Share Button */}
                <div className={styles.shareBtn}>
                  <FiShare2 />
                </div>

                {/* Social Icons */}
                <div className={styles.socialIcons}>
                  <FaFacebookF />
                  <FaTwitter />
                  <FaLinkedinIn />
                  <FaInstagram />
                </div>
              </div>

              <div className={styles.content}>
                <span>{member.role}</span>
                <h3>{member.name}</h3>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}