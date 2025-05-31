import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const AddressScreen = () => {
  const location = useLocation();
  const products = location.state?.products || [];

  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [showUPIPopup, setShowUPIPopup] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showCardPopup, setShowCardPopup] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const totalPrice = products.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  const handlePayment = () => {
    if (!address.trim()) {
      alert('Please enter your address');
      return;
    }

    if (paymentMethod === 'UPI') {
      setShowUPIPopup(true);
    } else if (paymentMethod === 'Card') {
      setShowCardPopup(true);
    } else {
      setSuccessMsg('Order placed successfully using Cash on Delivery');
    }
  };

  const handleUPISubmit = () => {
    if (!upiId.trim()) {
      alert('Please enter UPI ID');
      return;
    }
    setShowUPIPopup(false);
    setSuccessMsg(`Order placed successfully with UPI ID: ${upiId}`);
  };

  const handleCardSubmit = () => {
    const { number, expiry, cvv, name } = cardDetails;
    if (!number || !expiry || !cvv || !name) {
      alert('Please fill all card details');
      return;
    }
    setShowCardPopup(false);
    setSuccessMsg(`Order placed successfully with Card ending in ${number.slice(-4)}`);
  };

  return (
    <div style={containerStyle}>
      {/* Left Panel */}
      <div style={leftPanelStyle}>
        <h2>Address & Payment</h2>

        <h3>Order Summary:</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {products.map((item) => (
            <li key={item.id} style={orderItemStyle}>
              <img src={item.image} alt={item.title} style={itemImageStyle} />
              <div>
                <p style={{ margin: '0 0 5px', fontWeight: 'bold' }}>{item.title}</p>
                <p style={{ margin: 0 }}>${item.price.toFixed(2)}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3>Total: ${totalPrice}</h3>

        <div style={{ marginTop: '20px' }}>
          <label><strong>Shipping Address:</strong></label>
          <textarea
            rows="3"
            style={{ width: '100%', padding: '10px', marginTop: '8px' }}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div style={{ marginTop: '20px' }}>
          <label><strong>Payment Method:</strong></label>
          <div>
            <label>
              <input type="radio" value="UPI" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} />
              UPI
            </label>
            <label style={{ marginLeft: '20px' }}>
              <input type="radio" value="Card" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} />
              Card
            </label>
            <label style={{ marginLeft: '20px' }}>
              <input type="radio" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} />
              Cash on Delivery
            </label>
          </div>
        </div>

        <button
          onClick={handlePayment}
          style={confirmButtonStyle}
        >
          Confirm & Pay
        </button>

        {successMsg && (
          <p style={{ marginTop: '20px', fontSize: '18px', color: 'green' }}>
            ✅ {successMsg}
          </p>
        )}

        <div style={poemStyle}>
          <p>Pack your bags, the joy begins,</p>
          <p>With each product, happiness wins!</p>
          <p>A sweet surprise is on its way,</p>
          <p>Arriving soon—hip hip hooray!</p>
          <p>From cart to door, so fast and true,</p>
          <p>This shopping spree was made for you!</p>
        </div>
      </div>

      {/* Right Panel */}
      <div style={rightPanelStyle}>
        <img
          src="/assets/address.jpg"
          alt="Address Theme"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* UPI Popup */}
      {showUPIPopup && (
        <div style={popupOverlayStyle}>
          <div style={popupBoxStyle}>
            <h4>Enter your UPI ID</h4>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@upi"
              style={inputStyle}
            />
            <div>
              <button onClick={handleUPISubmit} style={submitButtonStyle}>Submit</button>
              <button onClick={() => setShowUPIPopup(false)} style={cancelButtonStyle}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Card Popup */}
      {showCardPopup && (
        <div style={popupOverlayStyle}>
          <div style={popupBoxStyle}>
            <h4>Enter Card Details</h4>
            <input type="text" placeholder="Card Number"
              value={cardDetails.number}
              onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
              style={inputStyle} />
            <input type="text" placeholder="Expiry Date (MM/YY)"
              value={cardDetails.expiry}
              onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
              style={inputStyle} />
            <input type="text" placeholder="CVV"
              value={cardDetails.cvv}
              onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
              style={inputStyle} />
            <input type="text" placeholder="Card Holder Name"
              value={cardDetails.name}
              onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
              style={inputStyle} />
            <div>
              <button onClick={handleCardSubmit} style={submitButtonStyle}>Submit</button>
              <button onClick={() => setShowCardPopup(false)} style={cancelButtonStyle}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Responsive Styles
const containerStyle = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  height: '100vh',
  backgroundImage: 'url("/assets/address_background.jpg")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundAttachment: 'fixed',
};

const leftPanelStyle = {
  flex: '1 1 100%',
  maxWidth: '100%',
  padding: '30px',
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  overflowY: 'auto',
  boxSizing: 'border-box',
};

const rightPanelStyle = {
  flex: '1 1 100%',
  maxWidth: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '300px',
};

const orderItemStyle = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '15px',
  borderBottom: '1px solid #ddd',
  paddingBottom: '10px',
};

const itemImageStyle = {
  width: '80px',
  height: '80px',
  objectFit: 'cover',
  marginRight: '15px',
  borderRadius: '8px',
  border: '1px solid #ccc',
};

const confirmButtonStyle = {
  marginTop: '30px',
  padding: '12px 20px',
  backgroundColor: '#4caf50',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontSize: '16px',
};

const poemStyle = {
  marginTop: '30px',
  fontStyle: 'italic',
  color: '#444',
  textAlign: 'center',
};

const popupOverlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 10,
};

const popupBoxStyle = {
  background: '#fff',
  padding: '30px',
  borderRadius: '8px',
  width: '320px',
  textAlign: 'center',
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '12px',
};

const submitButtonStyle = {
  padding: '10px 20px',
  backgroundColor: '#4caf50',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  marginRight: '10px',
};

const cancelButtonStyle = {
  padding: '10px 20px',
  backgroundColor: '#f44336',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
};

export default AddressScreen;
