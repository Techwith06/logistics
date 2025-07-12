import React, { useState, useEffect } from "react";
import About from "./aboutUs";
import Services from "./service";
import OurFeatures from "./features";
import Dataset from "./dataset";
import Quote from "./quote";
import Team from "./team";
import Testimonial from "./testimonial";

import image1 from "../img/transport-logistics-products.jpg";
import image2 from "../img/aerial-view-container-cargo-ship-sea.jpg";

const Home = () => {
  const slides = [
    { image: image1, caption: "Welcome to Our Website" },
    { image: image2, caption: "Discover Our Services" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <main style={styles.main}>
      {/* Slideshow section */}
      <div style={styles.container}>
        {slides.map((slide, index) => (
          <div
            key={index}
            style={{
              ...styles.slide,
              backgroundImage: `url(${slide.image})`,
              opacity: index === current ? 1 : 0,
              zIndex: index === current ? 2 : 1,
            }}
          >
            <div style={styles.caption}>
              <h2 style={styles.captionText}>{slide.caption}</h2>
              <div style={styles.buttonGroup}>
                <button style={styles.button}>Learn More</button>
                <button style={styles.button}>Contact Us</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Sections */}
      <About />
      <Services />
      <OurFeatures />
      <Dataset />
      <Quote />
      <Team />
      <Testimonial />
    
    </main>
  );
};

const styles = {
  main: {
    fontFamily: "Arial, sans-serif",
  },
  container: {
    width: "100%",
    height: "80vh",
    overflow: "hidden",
    position: "relative",
  },
  slide: {
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "100%",
    height: "80vh",
    position: "absolute",
    top: 0,
    left: 0,
    transition: "opacity 1s ease-in-out",
  },
  caption: {
    position: "absolute",
    top: "50%",
    left: "10%",
    transform: "translateY(-50%)",
    color: "#fff",
    textAlign: "left",
    zIndex: 2,
    maxWidth: "40%",
    textShadow: "0 2px 6px rgba(0,0,0,0.6)",
  },
  captionText: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "1rem",
  },
  buttonGroup: {
    display: "flex",
    gap: "1rem",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    fontWeight: "bold",
    backgroundColor: "#007BFF",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  buttonHover: {
    backgroundColor: "#0056b3",
  },
};

export default Home;
