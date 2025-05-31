import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import footwareApi from './api/FootwareApi';
import './FootwareScreen.css'; // Add a CSS file for styles

const FootwareScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { category } = location.state || {};

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setProducts(footwareApi);
  }, []);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    localStorage.setItem('cart', JSON.stringify([...cart, product]));
    alert('Product added to cart!');
  };

  const handleBuyNow = (product) => {
    navigate('/address', { state: { products: [product] } });
  };

  return (
    <div className="container">
      <div className="product-section">
        <h2 className="section-title">{category || 'Footwear'} Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} className="product-image" />
              <h4 className="product-title">{product.title}</h4>
              <p className="product-price"><strong>${product.price.toFixed(2)}</strong></p>
              <div className="button-group">
                <button className="add-btn" onClick={() => handleAddToCart(product)}>Add to Cart</button>
                <button className="buy-btn" onClick={() => handleBuyNow(product)}>Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="image-section">
        <img src="/assets/footwarelist.jpg" alt="Footwear Category" className="side-image" />
      </div>
    </div>
  );
};

export default FootwareScreen;
