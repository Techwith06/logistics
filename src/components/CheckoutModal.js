import React from 'react';

const CheckoutModal = ({ form, totalPrice, cartItems, onChange, onSubmit, onClose }) => {
  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <h2 style={styles.modalHeading}>Checkout Details</h2>
        <form onSubmit={onSubmit}>
          <label style={styles.modalLabel}>
            Name:
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              required
              style={styles.modalInput}
            />
          </label>
          <label style={styles.modalLabel}>
            Email:
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              style={styles.modalInput}
            />
          </label>
          <label style={styles.modalLabel}>
            Phone:
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={onChange}
              required
              style={styles.modalInput}
            />
          </label>
          <label style={styles.modalLabel}>
            Address:
            <textarea
              name="address"
              value={form.address}
              onChange={onChange}
              required
              style={styles.modalTextarea}
            />
          </label>
          <div style={styles.totalContainer}>
            <strong>Total:</strong> ₵{totalPrice}
          </div>
          <button type="submit" style={styles.modalPayButton}>
            Pay Now
          </button>
          <button
            type="button"
            style={styles.modalCancelButton}
            onClick={onClose}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.5)',
    zIndex: 1200,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    background: '#fff',
    padding: '2rem',
    borderRadius: '16px',
    width: '90%',
    maxWidth: '500px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
  },
  modalHeading: {
    fontSize: '1.8rem',
    marginBottom: '1.5rem',
    color: '#2d3748',
  },
  modalLabel: {
    display: 'block',
    marginBottom: '1rem',
    fontWeight: '600',
    color: '#2d3748',
  },
  modalInput: {
    width: '100%',
    padding: '0.6rem',
    fontSize: '1rem',
    marginTop: '0.3rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e0',
  },
  modalTextarea: {
    width: '100%',
    padding: '0.6rem',
    fontSize: '1rem',
    marginTop: '0.3rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e0',
    resize: 'vertical',
  },
  modalPayButton: {
    width: '100%',
    marginTop: '1rem',
    padding: '0.8rem',
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#fff',
    background: 'linear-gradient(135deg, #38a169, #68d391)',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
  },
  modalCancelButton: {
    width: '100%',
    marginTop: '0.5rem',
    padding: '0.7rem',
    fontSize: '1rem',
    fontWeight: '700',
    color: '#fff',
    background: '#e53e3e',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
  },
  totalContainer: {
    marginTop: '1rem',
    fontSize: '1.2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: '600',
    color: '#1a202c',
  },
};

export default CheckoutModal;
