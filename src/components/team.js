import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import johnImg from "../img/WhatsApp Image 2024-05-04 at 09.29.08_c7b9e870.jpg";
import janeImg from "../img/transport-logistics-products.jpg";
import mikeImg from "../img/aerial-view-container-cargo-ship-sea.jpg";

const teamMembers = [
  { name: "Woolley Samuel", image: johnImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Jane Smith", image: janeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Mike Johnson", image: mikeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Emily Brown", image: janeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Chris Evans", image: johnImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Olivia Wilson", image: mikeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Sophia Taylor", image: janeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Liam Moore", image: johnImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Noah Harris", image: mikeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
  { name: "Ava Martin", image: janeImg, socials: { facebook: "#", twitter: "#", linkedin: "#" } },
];

const Team = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section style={styles.container}>
      <h1 style={styles.title}>Meet Our Team</h1>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div key={index} style={styles.card}>
            <div
              style={styles.imageWrapper}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img src={member.image} alt={member.name} style={styles.image} />
              <div
                style={{
                  ...styles.overlay,
                  opacity: hoveredIndex === index ? 1 : 0,
                  transform: hoveredIndex === index ? "translateY(0)" : "translateY(20%)",
                }}
              >
                <div style={styles.socials}>
                  <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className="social-link" style={styles.link}>
                    <FaFacebookF style={styles.icon} />
                  </a>
                  <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="social-link" style={styles.link}>
                    <FaTwitter style={styles.icon} />
                  </a>
                  <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" style={styles.link}>
                    <FaLinkedinIn style={styles.icon} />
                  </a>
                </div>
              </div>
            </div>
            <h3 style={styles.name}>{member.name}</h3>
          </div>
        ))}
      </div>

      <style>
        {`
          .team-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 2rem;
            justify-items: center;
          }

          @media (max-width: 1200px) {
            .team-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          @media (max-width: 768px) {
            .team-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 500px) {
            .team-grid {
              grid-template-columns: 1fr;
            }
          }

          .social-link:hover svg {
            color: #38bdf8;
            transform: scale(1.2);
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  container: {
    padding: "4rem 2rem",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "3rem",
  },
  card: {
    width: "100%",
    maxWidth: "250px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    paddingBottom: "1rem",
  },
  imageWrapper: {
    position: "relative",
    overflow: "hidden",
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px",
    cursor: "pointer",
  },
  image: {
    width: "100%",
    display: "block",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    color: "#fff",
    transition: "opacity 0.4s, transform 0.4s",
  },
  socials: {
    display: "flex",
    gap: "1rem",
  },
  link: {
    display: "inline-flex",
    transition: "transform 0.3s",
  },
  icon: {
    fontSize: "1.2rem",
    color: "#fff",
    cursor: "pointer",
  },
  name: {
    marginTop: "1rem",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#333",
  },
};

export default Team;
