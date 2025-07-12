import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    needs: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    setTimeout(() => {
      setStatus("Message sent successfully!");
      setForm({
        name: "",
        email: "",
        subject: "",
        needs: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Contact Us</h1>
        <p style={styles.subheading}>Let us know how we can help you.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            name="subject"
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="needs"
            value={form.needs}
            onChange={handleChange}
            required
            style={styles.select}
          >
            <option value="">-- Select Your Need --</option>
            <option value="Product Inquiry">Product Inquiry</option>
            <option value="Payment Issue">Payment Issue</option>
            <option value="Refund Request">Refund Request</option>
            <option value="Technical Support">Technical Support</option>
            <option value="General Feedback">General Feedback</option>
          </select>

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            required
            style={styles.textarea}
          />

          <button type="submit" style={styles.button}>
            Send Message
          </button>

          {status && <p style={styles.status}>{status}</p>}
        </form>
      </div>
    </section>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    padding: "2rem 1rem",
    backgroundColor: "#edf2f7",
    minHeight: "100vh",
  },
  container: {
    width: "100%",
    maxWidth: "600px",
    background: "#fff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.1)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  heading: {
    fontSize: "2rem",
    textAlign: "center",
    color: "#2d3748",
    marginBottom: "0.5rem",
  },
  subheading: {
    textAlign: "center",
    color: "#718096",
    marginBottom: "1.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.75rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #cbd5e0",
    outline: "none",
  },
  select: {
    padding: "0.75rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #cbd5e0",
    backgroundColor: "#fff",
    outline: "none",
  },
  textarea: {
    padding: "0.75rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #cbd5e0",
    resize: "vertical",
    outline: "none",
  },
  button: {
    padding: "0.75rem",
    fontSize: "1rem",
    borderRadius: "8px",
    backgroundColor: "#3182ce",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    transition: "background 0.3s ease",
  },
  status: {
    marginTop: "1rem",
    color: "#38a169",
    textAlign: "center",
    fontWeight: 500,
  },
};

export default Contact;
