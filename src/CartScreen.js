import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CartScreen = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  }, []);

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Cart is empty!');
      return;
    }
    navigate('/address', { state: { products: cartItems } });
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div
      style={{
        backgroundImage: 'url("/assets/cart.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        padding: '40px 20px',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '500px',
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '12px',
          padding: '20px',
          boxSizing: 'border-box',
        }}
      >
        <h2 style={{ textAlign: 'center', fontSize: '24px' }}>Your Cart</h2>
        {cartItems.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '18px' }}>Your cart is empty.</p>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    border: '1px solid #ddd',
                    borderRadius: '10px',
                    padding: '12px',
                    backgroundColor: '#fff',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginRight: '16px',
                      marginBottom: '10px',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: '150px' }}>
                    <h4 style={{ fontSize: '16px', margin: '0 0 5px 0' }}>{item.title}</h4>
                    <p style={{ margin: 0 }}><strong>${item.price.toFixed(2)}</strong></p>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    style={{
                      backgroundColor: '#f44336',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      marginTop: '10px',
                      width: '100%',
                      maxWidth: '100px',
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '20px' }}>Total: ${totalPrice}</h3>
              <button
                onClick={handleCheckout}
                style={{
                  backgroundColor: '#4caf50',
                  color: '#fff',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  marginTop: '10px',
                  width: '100%',
                  maxWidth: '300px',
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartScreen;
