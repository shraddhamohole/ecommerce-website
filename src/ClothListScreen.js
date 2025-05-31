import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import clothApi from './api/clothApi';

const ClothListScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { category } = location.state || {};

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setProducts(clothApi);
  }, []);

  const handleAddToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    alert('Product added to cart!');
  };

  const handleBuyNow = (product) => {
    navigate('/address', { state: { products: [product] } });
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftSection}>
        <h2 style={styles.heading}>{category || 'Clothes'} Products</h2>
        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product.id} style={styles.card}>
              <img src={product.image} alt={product.title} style={styles.image} />
              <h4>{product.title}</h4>
              <p><strong>${product.price.toFixed(2)}</strong></p>
              <div style={styles.buttonGroup}>
                <button onClick={() => handleAddToCart(product)} style={styles.cartButton}>Add to Cart</button>
                <button onClick={() => handleBuyNow(product)} style={styles.buyButton}>Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.rightSection}>
        <img src="/assets/clothlist.avif" alt="Clothes Category" style={styles.sideImage} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexWrap: 'wrap', // wraps on small screen
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  leftSection: {
    flex: '2 1 100%',
    marginBottom: '20px',
  },
  heading: {
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '20px',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '16px',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
    flexWrap: 'wrap',
  },
  cartButton: {
    flex: 1,
    backgroundColor: '#2196f3',
    color: 'white',
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
  },
  buyButton: {
    flex: 1,
    backgroundColor: '#4caf50',
    color: 'white',
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
  },
  rightSection: {
    flex: '1 1 100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sideImage: {
    width: '100%',
    maxHeight: '400px',
    objectFit: 'contain',
    borderRadius: '12px',
  },
};

export default ClothListScreen;
