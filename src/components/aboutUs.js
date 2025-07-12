import React from "react";
import { FaTruckMoving, FaWarehouse } from "react-icons/fa";
import aboutImage from "../img/cinematic-style-mall.jpg"; // Adjust path if needed

const About = () => (
  <section style={styles.container}>
    <div style={styles.imageContainer}>
      <img src={aboutImage} alt="About Us" style={styles.image} />
    </div>
    <div style={styles.captionContainer}>
      <h2 style={styles.title}>About Our Logistics Company</h2>
      <p style={styles.text}>
        We specialize in efficient, reliable logistics solutions that help your business thrive. Our mission is to connect the world through streamlined supply chains and outstanding customer service.
      </p>

      <div style={styles.iconsContainer}>
        <div style={styles.iconBox}>
          <FaTruckMoving size={40} color="#38bdf8" />
          <p>Fast & Secure Transport</p>
        </div>
        <div style={styles.iconBox}>
          <FaWarehouse size={40} color="#38bdf8" />
          <p>Reliable Warehousing</p>
        </div>
      </div>

      <button style={styles.button}>Explore More</button>
    </div>
  </section>
);

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center", // center horizontally
    gap: "3rem",              // space between image and caption
    padding: "4rem 2rem",
    backgroundColor: "#f4f4f4",
    minHeight: "100vh",       // fill viewport for vertical centering
    boxSizing: "border-box",
  },
  imageContainer: {
    flex: "1 1 40%",
    maxWidth: "500px",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
  },
  captionContainer: {
    flex: "1 1 400px",
    maxWidth: "600px",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  text: {
    fontSize: "1rem",
    marginBottom: "2rem",
    lineHeight: "1.6",
  },
  iconsContainer: {
    display: "flex",
    gap: "2rem",
    marginBottom: "2rem",
    flexWrap: "wrap",
  },
  iconBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: "200px",
    textAlign: "center",
  },
  button: {
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    backgroundColor: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default About;
