import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

const Quote = () => {
  return (
    <section style={styles.container}>
      {/* Left Side: Quote Information */}
      <div style={styles.left}>
        <h1 style={styles.heading}>Get A Quote</h1>
        <h2 style={styles.subheading}>Request a Free Quote!</h2>
        <p style={styles.text}>
          In times of need, we are here for you. Experience reliability and excellence with our logistics services.
          We handle every detail with care so you can focus on what matters. Let us simplify your shipping with
          tailored solutions that fit your needs perfectly.
        </p>
        <div style={styles.contact}>
          <div style={styles.contactIcon}>
            <FaPhoneAlt style={styles.phoneIcon} />
            <div>
              <p style={styles.callText}>Call us for any inquiries!</p>
              <p style={styles.phone}>+012 345 6789</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Quote Form */}
      <div style={styles.right}>
        <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
          {/* Row 1 */}
          <div style={styles.row}>
            <input type="text" placeholder="Your Name" style={styles.input} required />
            <input type="email" placeholder="Your Email" style={styles.input} required />
          </div>
          {/* Row 2 */}
          <div style={styles.row}>
            <input type="tel" placeholder="Your Mobile" style={styles.input} required />
            <select style={styles.input} required>
              <option value="">Select a Freight Option</option>
              <option value="air">Air Freight</option>
              <option value="ocean">Ocean Freight</option>
              <option value="road">Road Freight</option>
              <option value="train">Train Freight</option>
            </select>
          </div>
          {/* Special Note */}
          <textarea placeholder="Special Note" style={styles.textarea} rows={4}></textarea>

          <button type="submit" style={styles.button}>
            Submit Request
          </button>
        </form>
      </div>
    </section>
  );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "2rem",
    padding: "4rem 2rem",
    boxSizing: "border-box",
  },
  left: {
    flex: "1 1 400px",
    textAlign: "left",
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  subheading: {
    fontSize: "1.75rem",
    marginBottom: "1.5rem",
    color: "#38bdf8",
  },
  text: {
    fontSize: "1rem",
    color: "#555",
    marginBottom: "2rem",
    lineHeight: 1.6,
  },
  contact: {
    marginTop: "2rem",
  },
  contactIcon: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  phoneIcon: {
    fontSize: "2rem",
    color: "#38bdf8",
  },
  callText: {
    fontSize: "1.1rem",
    marginBottom: "0.3rem",
  },
  phone: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#38bdf8",
  },
  right: {
    flex: "1 1 500px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
  },
  input: {
    flex: "1 1 48%",
    padding: "0.75rem 1rem",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1rem",
    width: "100%",
  },
  textarea: {
    padding: "0.75rem 1rem",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1rem",
    resize: "vertical",
    width: "90%",
  },
  button: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default Quote;
