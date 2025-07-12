import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { CartContext } from './cartContext';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/products/');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <section style={styles.container}>
      <h1 style={styles.title}>Our Products</h1>
      <div style={styles.grid}>
        {products.map((product) => {
          const imageUrl = product.image
            ? `http://127.0.0.1:8000/media/${product.image}`
            : "https://via.placeholder.com/300x200.png?text=No+Image";

          const originalPrice = parseFloat(product.cost_of_the_product);
          const discountPercent = parseFloat(product.discount_offered);
          const hasDiscount = discountPercent > 0;
          const discountedPrice = hasDiscount
            ? (originalPrice * (1 - discountPercent / 100)).toFixed(2)
            : originalPrice.toFixed(2);

          const isHighRisk = product.return_risk === 'Likely Return';
          const isHighProductRisk = product.product_return_risk === 'High';

          return (
            <div
              key={`${product.id}-${product.id_number}`}
              className="product-card"
              style={{
                ...styles.card,
                border: isHighRisk || isHighProductRisk ? '2px solid #e53e3e' : 'none',
              }}
            >
              <div style={styles.imageContainer}>
                <img
                  src={imageUrl}
                  alt={`Product ${product.id_number}`}
                  style={styles.image}
                />
                {hasDiscount && (
                  <div style={styles.discountBadge}>
                    -{discountPercent}%
                  </div>
                )}
              </div>
              <div style={styles.details}>
                <p style={styles.id}><strong>ID:</strong> {product.id_number}</p>
                <h2 style={styles.name}>{product.name}</h2>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: isHighRisk ? '#e53e3e' : '#2f855a',
                    fontWeight: 500,
                  }}
                >
                  🧠 <strong>Behavior:</strong> {product.return_risk}
                </p>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: isHighProductRisk ? '#e53e3e' : '#2f855a',
                    fontWeight: 500,
                  }}
                >
                  📦 <strong>Product Risk:</strong> {product.product_return_risk}
                </p>

                <div style={styles.priceContainer}>
                  {hasDiscount ? (
                    <>
                      <span style={styles.originalPrice}>₵{originalPrice.toFixed(2)}</span>
                      <span style={styles.discountedPrice}>₵{discountedPrice}</span>
                    </>
                  ) : (
                    <span style={styles.discountedPrice}>₵{originalPrice.toFixed(2)}</span>
                  )}
                </div>

                <button
                  style={styles.addToCartButton}
                  onClick={() => handleAddToCart({
                    ...product,
                    finalPrice: discountedPrice,
                  })}
                  title="Add to Cart"
                >
                  🛒
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const styles = {
  container: {
    padding: '2rem 1rem',
    fontFamily: "'Roboto', sans-serif",
    background: 'linear-gradient(to right, #f8f9fc, #e2e6f0)',
    minHeight: '100vh',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2d3748',
    marginBottom: '2rem',
    textAlign: 'center',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '1.5rem',
    width: '100%',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transform: 'scale(1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer',
    position: 'relative',
  },
  imageContainer: {
    overflow: 'hidden',
    height: '200px',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  discountBadge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: '#e53e3e',
    color: '#fff',
    fontWeight: '700',
    fontSize: '0.9rem',
    padding: '0.4rem 0.7rem',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s ease',
  },
  details: {
    padding: '1.5rem',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  id: {
    fontSize: '0.9rem',
    color: '#718096',
  },
  name: {
    fontSize: '1.4rem',
    color: '#2d3748',
    fontWeight: '600',
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  originalPrice: {
    textDecoration: 'line-through',
    color: '#a0aec0',
    fontSize: '1.1rem',
  },
  discountedPrice: {
    fontSize: '1.3rem',
    color: '#38a169',
    fontWeight: '600',
  },
  addToCartButton: {
    alignSelf: 'flex-end',
    marginTop: 'auto',
    padding: '0.6rem 0.8rem',
    fontSize: '1.4rem',
    backgroundColor: '#3182ce',
    color: '#fff',
    border: 'none',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'transform 0.3s, background-color 0.3s',
  },
};

// Global hover styles
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
  .product-card:hover {
    transform: scale(1.05);
    box-shadow: 0 15px 35px rgba(0,0,0,0.2);
  }
  .product-card:hover img {
    transform: scale(1.1);
  }
  .product-card:hover .discount-badge {
    transform: scale(1.1);
  }
`;
document.head.appendChild(styleSheet);

export default ProductList;
