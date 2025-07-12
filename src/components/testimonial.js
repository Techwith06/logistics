import React, { useState } from "react";
import client1 from "../img/aerial-view-container-cargo-ship-sea.jpg";
import client2 from "../img/transport-logistics-products.jpg";
import client3 from "../img/aerial-view-container-cargo-ship-sea.jpg";

const testimonials = [
  { image: client1, caption: "Logistics made easy! Their service is reliable and efficient.", name: "Alice Green" },
  { image: client2, caption: "Outstanding customer support and on-time delivery every time.", name: "Bob Brown" },
  { image: client3, caption: "They took the stress out of shipping for my business!", name: "Carol White" },
  { image: client2, caption: "Professional, friendly, and always on schedule — highly recommended!", name: "David Miller" },
  { image: client1, caption: "A seamless experience from start to finish. Excellent team.", name: "Emma Stone" },
  { image: client3, caption: "Quick response and flexible solutions tailored to our needs.", name: "Frank Adams" },
  { image: client2, caption: "They exceeded our expectations in every way. Fantastic service!", name: "Grace Wilson" },
  { image: client1, caption: "Transparent pricing and timely deliveries. Our go-to logistics partner.", name: "Henry Clark" },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section style={styles.container}>
      <h1 style={styles.title}>
        Testimonial
        <br />
        <span style={styles.subtitle}>Our Clients Say!</span>
      </h1>

      <div style={styles.sliderWrapper}>
        <div
          style={{
            ...styles.slider,
            transform: `translateX(calc(50% - ${(activeIndex + 0.5) * (styles.card.minWidth + 20)}px))`,
          }}
        >
          {testimonials.map((testimonial, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={index}
                style={{
                  ...styles.card,
                  opacity: isActive ? 1 : 0.4,
                  transform: isActive ? "scale(1.1)" : "scale(0.9)",
                }}
              >
                <img src={testimonial.image} alt={testimonial.name} style={styles.image} />
                <p style={styles.caption}>{testimonial.caption}</p>
                <h3 style={styles.name}>{testimonial.name}</h3>
              </div>
            );
          })}
        </div>
      </div>

      <div style={styles.controls}>
        <button onClick={prevTestimonial} style={styles.button}>‹</button>
        <button onClick={nextTestimonial} style={styles.button}>›</button>
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .slider-card {
              min-width: 150px !important;
            }
          }
          @media (max-width: 480px) {
            .slider-card {
              min-width: 140px !important;
            }
            .testimonial-controls button {
              width: 35px !important;
              height: 35px !important;
              font-size: 0.2rem !important;
            }
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  container: {
    padding: "4rem 2rem",
    textAlign: "center",
    backgroundColor: "#f4f6f9",
    position: "relative",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  subtitle: {
    fontSize: "1.5rem",
    color: "#38bdf8",
  },
  sliderWrapper: {
    width: "100%",
    overflow: "hidden",
    marginTop: "3rem",
  },
  slider: {
    display: "flex",
    alignItems: "center",
    transition: "transform 0.6s ease",
  },
  card: {
    minWidth: 300,
    margin: "0 10px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    padding: "2rem 1rem",
    transition: "transform 0.6s ease, opacity 0.6s ease",
  },
  image: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "1rem",
  },
  caption: {
    fontSize: "1rem",
    color: "#555",
    marginBottom: "1rem",
    lineHeight: 1.5,
  },
  name: {
    fontSize: "1.1rem",
    fontWeight: "bold",
    color: "#333",
  },
  controls: {
    display: "flex",
    justifyContent: "center",
    marginTop: "2rem",
    gap: "1rem",
  },
  button: {
    backgroundColor: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    fontSize: "1.5rem",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default Testimonial;
