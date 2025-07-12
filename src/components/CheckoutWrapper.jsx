import React, { useState } from 'react';
import CheckoutModal from './CheckoutModal'; // assuming your modal is in same folder

const CheckoutWrapper = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Item 1', price: 30 },
    { id: 2, name: 'Item 2', price: 20 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const orderData = {
      ...form,
      total: totalPrice,
      items: cartItems,
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/orders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("✅ Order placed successfully!");
        setForm({ name: '', email: '', phone: '', address: '' });
        setCartItems([]); // Optionally clear the cart
        setIsModalOpen(false);
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      alert(`⚠️ Request failed: ${error.message}`);
    }
  };

  return (
    <div>
      <h1>Your Cart</h1>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name}: ₵{item.price}
          </li>
        ))}
      </ul>
      <button onClick={() => setIsModalOpen(true)}>Proceed to Checkout</button>

      {isModalOpen && (
        <CheckoutModal
          form={form}
          totalPrice={totalPrice}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default CheckoutWrapper;
