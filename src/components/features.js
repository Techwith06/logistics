import React from "react";
import { FaGlobe, FaClock, FaPhoneAlt } from "react-icons/fa";
import logisticsImg from "../img/aerial-view-container-cargo-ship-sea.jpg"; // adjust as needed

const styles = {
  container: {
    padding: "2rem 2rem",
    backgroundColor: "#fff",
    boxSizing: "border-box",
  },
  content: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem"
  },
  textSection: {
    flex: "1 1 500px",
    textAlign: "left",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  subtitle: {
    fontSize: "1.5rem",
    marginBottom: "2rem",
    color: "#555",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "1.5rem",
  },
  card: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1rem",
    backgroundColor: "none",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    padding: "1rem",
    transition: "transform 0.3s ease",
  },
  icon: {
    fontSize: "2rem",
    color: "#38bdf8",
    minWidth: "2rem",
  },
  cardTitle: {
    fontSize: "1.25rem",
    fontWeight: "bold",
    margin: 0,
  },
  description: {
    fontSize: "1rem",
    color: "#555",
    margin: 0,
  },
  imageSection: {
    flex: "1 1 500px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    maxWidth: "450px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
  },
  // Responsive adjustments for small screens:
  "@media (maxWidth: 768px)": {
    content: {
      flexDirection: "column",
      textAlign: "center",
    },
    textSection: {
      textAlign: "center",
    },
    grid: {
      gridTemplateColumns: "1fr",
    },
  },
};

const features = [
  {
    icon: <FaGlobe style={styles.icon} />,
    title: "Worldwide Service",
    description: "We deliver across the globe with seamless logistics solutions.",
  },
  {
    icon: <FaClock style={styles.icon} />,
    title: "On Time Delivery",
    description: "Your shipments arrive on schedule, every time.",
  },
  {
    icon: <FaPhoneAlt style={styles.icon} />,
    title: "24/7 Telephone Support",
    description: "Our support team is available around the clock for your needs.",
  },
];

const OurFeatures = () => (
  <section style={styles.container}>
    <div
      style={{
        ...styles.content,
        ...(window.innerWidth <= 768 && {
          flexDirection: "column",
          textAlign: "center",
        }),
      }}
    >
      <div
        style={{
          ...styles.textSection,
          ...(window.innerWidth <= 768 && { textAlign: "center" }),
        }}
      >
        <h1 style={styles.title}>Our Features</h1>
        <h2 style={styles.subtitle}>
          We Are Trusted Logistics Company Since 1990
        </h2>
        <div style={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} style={styles.card}>
              {feature.icon}
              <div>
                <h3 style={styles.cardTitle}>{feature.title}</h3>
                <p style={styles.description}>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={styles.imageSection}>
        <img src={logisticsImg} alt="Logistics" style={styles.image} />
      </div>
    </div>
  </section>
);

export default OurFeatures;
