import React, { useContext, useState, useMemo } from 'react';
import { CartContext } from './cartContext';
import axios from 'axios';
import CheckoutModal from './CheckoutModal';

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + parseFloat(item.finalPrice), 0).toFixed(2);
  }, [cartItems]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const orderData = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        total: totalPrice,
        items: cartItems,
      };

      const res = await axios.post('http://127.0.0.1:8000/api/orders/', orderData);

      if (res.status === 201) {
        const handler = window.PaystackPop.setup({
          key: 'pk_test_9b9b484a4d9bc5fc6c7e45dc51cb79ee68bf0b33',
          email: form.email,
          amount: parseFloat(totalPrice) * 100,
          currency: 'GHS',
          ref: `ORD-${new Date().getTime()}`,
          callback: function (response) {
            alert('✅ Payment successful! Reference: ' + response.reference);
            setShowModal(false);
          },
          onClose: function () {
            alert('⚠️ Payment popup closed.');
          },
        });

        handler.openIframe();
      } else {
        alert('❌ Order creation failed.');
      }
    } catch (error) {
      console.error('Order submission failed:', error);
      if (error.response) {
        alert('❌ ' + JSON.stringify(error.response.data));
      } else {
        alert('❌ Server unreachable. Please try again later.');
      }
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={styles.cartButton}
        title="View Cart"
      >
        🛒
        {cartItems.length > 0 && <span style={styles.badge}>{cartItems.length}</span>}
      </button>

      {isOpen && (
        <div style={styles.cartContainer}>
          <h3 style={styles.heading}>🛒 Your Cart</h3>
          {cartItems.length === 0 ? (
            <p style={styles.emptyMessage}>Your cart is empty.</p>
          ) : (
            <>
              <ul style={styles.cartList}>
                {cartItems.map((item, index) => (
                  <li key={index} style={styles.cartItem}>
                    <span>{item.name} - ₵{item.finalPrice}</span>
                    <button
                      onClick={() => removeFromCart(index)}
                      style={styles.deleteButton}
                      title="Remove item"
                    >
                      🗑️
                    </button>
                  </li>
                ))}
              </ul>
              <div style={styles.totalContainer}>
                <strong>Total:</strong> ₵{totalPrice}
              </div>
              <button
                style={styles.checkoutButton}
                onClick={() => setShowModal(true)}
              >
                Checkout
              </button>
            </>
          )}
        </div>
      )}

      {showModal && (
        <CheckoutModal
          form={form}
          totalPrice={totalPrice}
          cartItems={cartItems}
          onChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

const styles = {
  cartButton: {
    position: 'fixed',
    top: '100px',
    right: '20px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #3182ce, #63b3ed)',
    color: '#fff',
    fontSize: '1.8rem',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
    zIndex: 1100,
    backdropFilter: 'blur(5px)',
    transition: 'transform 0.3s ease',
  },
  badge: {
    position: 'absolute',
    top: '5px',
    right: '5px',
    background: '#e53e3e',
    color: '#fff',
    borderRadius: '50%',
    padding: '0.2rem 0.5rem',
    fontSize: '0.8rem',
    fontWeight: '700',
  },
  cartContainer: {
    position: 'fixed',
    top: '170px',
    right: '20px',
    width: '320px',
    maxHeight: '70vh',
    overflowY: 'auto',
    padding: '1.5rem',
    borderRadius: '20px',
    background: 'rgba(255, 255, 255, 0.75)',
    backdropFilter: 'blur(15px)',
    boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    zIndex: 1000,
  },
  heading: {
    marginBottom: '1rem',
    fontSize: '1.5rem',
    color: '#2d3748',
    fontWeight: '700',
  },
  emptyMessage: {
    fontSize: '1rem',
    color: '#4a5568',
  },
  cartList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
    padding: '0.5rem 0',
    fontSize: '1rem',
    color: '#2d3748',
  },
  deleteButton: {
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '1.2rem',
    color: '#e53e3e',
    transition: 'transform 0.2s',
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
  checkoutButton: {
    marginTop: '1.2rem',
    width: '100%',
    padding: '0.8rem',
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#fff',
    background: 'linear-gradient(135deg, #38a169, #68d391)',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'transform 0.3s, background-color 0.3s',
  },
};

export default Cart;
