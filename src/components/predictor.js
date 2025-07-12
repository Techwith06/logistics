import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Predictor = ({ orderId, isOpen, onClose }) => {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/orders/predict/${orderId}/`);
        setResult(response.data);
      } catch (error) {
        console.error('Error fetching prediction:', error);
      }
    };

    if (orderId && isOpen) fetchPrediction();
  }, [orderId, isOpen]);

  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button style={styles.closeBtn} onClick={onClose}>✖</button>
        {!result ? (
          <p>🔄 Loading prediction...</p>
        ) : (
          <>
            <h2>📦 Return Prediction Result</h2>
            <p><strong>Risk Flag:</strong> {result.risk_flag}</p>
            <p><strong>Prediction:</strong> {result.prediction === 1 ? 'Will likely return' : 'Will likely keep'}</p>
            <p><strong>Return Probability:</strong> {(result.probability * 100).toFixed(2)}%</p>

            <h3>Product Info</h3>
            <ul>
              <li><strong>Name:</strong> {result.product.name}</li>
              <li><strong>Customer Rating:</strong> {result.product.customer_rating}</li>
              <li><strong>Cost of Product:</strong> ₵{result.product.cost_of_the_product}</li>
              <li><strong>Product Importance:</strong> {result.product.product_importance}</li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    background: '#fff',
    padding: '2rem',
    borderRadius: '12px',
    width: '90%',
    maxWidth: '500px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    position: 'relative',
    fontSize: '1rem',
  },
  closeBtn: {
    position: 'absolute',
    top: '10px',
    right: '15px',
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
  }
};

export default Predictor;
