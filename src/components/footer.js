import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container} className="footer-container">
        {/* Address */}
        <div style={styles.column} className="footer-column">
          <h3 style={styles.title}>Address</h3>
          <p style={styles.text}>123 Street, New York, USA</p>
          <p style={styles.text}>+012 345 67890</p>
          <p style={styles.text}>info@example.com</p>
          <div style={styles.socials}>
            <a href="#" className="social-link" style={styles.socialLink}><FaFacebookF /></a>
            <a href="#" className="social-link" style={styles.socialLink}><FaTwitter /></a>
            <a href="#" className="social-link" style={styles.socialLink}><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Services */}
        <div style={styles.column} className="footer-column">
          <h3 style={styles.title}>Services</h3>
          <ul style={styles.list}>
            {[
              "Air Freight",
              "Ocean Freight",
              "Road Freight",
              "Rail Freight",
              "Custom Clearance",
              "Warehouse Solutions",
            ].map((service, i) => (
              <li key={i} style={styles.listItem}>
                <a href="#" className="footer-link" style={styles.link}>
                  <span style={styles.arrow}>›</span> {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div style={styles.column} className="footer-column">
          <h3 style={styles.title}>Quick Links</h3>
          <ul style={styles.list}>
            {["Home", "Shop", "Contact"].map((link, i) => (
              <li key={i} style={styles.listItem}>
                <a href="#" className="footer-link" style={styles.link}>
                  <span style={styles.arrow}>›</span> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div style={styles.column} className="footer-column">
          <h3 style={styles.title}>Newsletter</h3>
          <p style={styles.text}>Subscribe to our newsletter</p>
          <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>Submit</button>
          </form>
        </div>
      </div>

      <p style={styles.copyright}>
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </p>

      <style>
        {`
          .footer-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            max-width: 1200px;
            margin: 0 auto;
          }
          .footer-column {
            flex: 1 1 220px;
            margin-bottom: 2rem;
            min-width: 220px;
          }
          .social-link:hover {
            color: #38bdf8 !important;
          }
          .footer-link:hover {
            color: #38bdf8 !important;
          }
          @media (max-width: 768px) {
            .footer-container {
              flex-direction: column !important;
              text-align: center;
            }
            .footer-column {
              width: 100% !important;
              margin-bottom: 2rem;
            }
          }
        `}
      </style>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#111",
    color: "#eee",
    padding: "4rem 2rem",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    maxWidth: "1200px",
    margin: "0 auto",
    justifyContent: "space-between",
  },
  column: {
    flex: "1 1 220px",
    marginBottom: "2rem",
    minWidth: "220px",
  },
  title: {
    fontSize: "1.4rem",
    marginBottom: "1rem",
    color: "#38bdf8",
  },
  text: {
    fontSize: "1rem",
    marginBottom: "0.5rem",
  },
  socials: {
    display: "flex",
    gap: "1rem",
    marginTop: "1rem",
  },
  socialLink: {
    color: "#eee",
    fontSize: "1.2rem",
    transition: "color 0.3s",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    marginBottom: "0.5rem",
  },
  link: {
    color: "#eee",
    textDecoration: "none",
    transition: "color 0.3s",
  },
  arrow: {
    color: "#38bdf8",
    marginRight: "0.5rem",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexWrap: "nowrap",
    marginTop: "1rem",
  },
  input: {
    flex: "1",
    padding: "0.5rem",
    borderRadius: "5px 0 0 5px",
    border: "none",
    outline: "none",
  },
  button: {
    backgroundColor: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "0 5px 5px 0",
    padding: "0 1rem",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  copyright: {
    textAlign: "center",
    marginTop: "2rem",
    fontSize: "0.9rem",
    color: "#999",
  },
};

export default Footer;
