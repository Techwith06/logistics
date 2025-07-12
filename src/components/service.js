import React from "react";
import { FaArrowRight } from "react-icons/fa";
import airImg from "../img/airplane-track-front-view-generative-ai.jpg";
import oceanImg from "../img/aerial-view-container-cargo-ship-sea.jpg";
import roadImg from "../img/vehicle-move.jpg";
import trainImg from "../img/railroad-track-transportation-mode-transport-locomotive-industry-freight-transportation-shipping-steam-train-generative-ai.jpg";
import customsImg from "../img/warehouse-worker-scanning-inventory-storage-facility.jpg";
import warehouseImg from "../img/photorealistic-scene-with-warehouse-logistics-operations.jpg";

const services = [
  { 
    image: airImg, 
    caption: "Air Freight",
    description: "Fast and reliable air transportation for your urgent shipments."
  },
  { 
    image: oceanImg, 
    caption: "Ocean Freight",
    description: "Cost-effective sea shipping for large and bulk cargo."
  },
  { 
    image: roadImg, 
    caption: "Road Freight",
    description: "Flexible trucking solutions for door-to-door delivery."
  },
  { 
    image: trainImg, 
    caption: "Train Freight",
    description: "Efficient rail transport for heavy and long-distance goods."
  },
  { 
    image: customsImg, 
    caption: "Customs Clearance",
    description: "Expert customs handling to smooth your imports & exports."
  },
  { 
    image: warehouseImg, 
    caption: "Warehouse Solutions",
    description: "Secure storage with inventory management and distribution."
  },
];

const Services = () => (
  <section style={styles.container}>
    <h1 style={styles.title}>Our Services</h1>
    <div style={styles.grid}>
      {services.map((service, index) => (
        <div key={index} className="service-card" style={styles.card}>
          <img src={service.image} alt={service.caption} style={styles.image} />
          <div style={styles.captionContainer}>
            <p style={styles.caption}>{service.caption}</p>
            <p style={styles.description}>{service.description}</p>
            <div className="arrow-container" style={styles.arrowContainer}>
              <FaArrowRight style={styles.arrow} />
              <span className="read-more" style={styles.readMore}>Read More</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    <style>
      {`
        .service-card {
          position: relative;
          overflow: hidden;
          cursor: default;
        }
        .arrow-container {
          display: flex;
          align-items: center;
          transition: margin-left 0.4s;
          cursor: pointer;
        }
        .read-more {
          opacity: 0;
          margin-left: 0;
          transition: opacity 0.4s, margin-left 0.4s;
          color: #38bdf8;
          font-size: 0.9rem;
          white-space: nowrap;
        }
        .arrow-container:hover {
          margin-left: 10px;
        }
        .arrow-container:hover .read-more {
          opacity: 1;
          margin-left: 10px;
        }
      `}
    </style>
  </section>
);

const styles = {
  container: {
    padding: "2rem clamp(1rem, 5vw, 9rem)",  // Responsive horizontal padding
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "3rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", // Responsive grid
    gap: "2rem",
    justifyItems: "center",
    width: "100%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    overflow: "hidden",
    maxWidth: "300px",
    width: "100%",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    marginBottom: "1rem",
  },
  captionContainer: {
    padding: "0 1rem 2rem 1rem",
    position: "relative",
  },
  caption: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    margin: "0 0 0.5rem 0",
  },
  description: {
    fontSize: "0.95rem",
    color: "#555",
    margin: "0 0 2rem 0",
  },
  arrowContainer: {
    position: "absolute",
    bottom: "1rem",
    left: "1rem",
    display: "flex",
    alignItems: "center",
  },
  arrow: {
    color: "#38bdf8",
    fontSize: "1rem",
    flexShrink: 0,
  },
  readMore: {
    marginLeft: "0",
    opacity: 0,
  },
};

export default Services;
