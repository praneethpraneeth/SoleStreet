
import React, { useState } from 'react';
import './Checkout.css';

function Checkout({
  cartItems,
  onPlaceOrder,
  onBackToCart,
}) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [address, setAddress] = useState({
    fullName: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder(address);
  };

  return (
    <section className="checkout-section">
      <h2>CHECKOUT</h2>

      <div className="checkout-container">

        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Delivery Address</h3>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={address.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            value={address.mobile}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Full Address</label>
          <textarea
            name="address"
            value={address.address}
            onChange={handleChange}
            placeholder="House number, street, area"
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            value={address.city}
            onChange={handleChange}
            placeholder="Enter city"
            required
          />

          <label>State</label>
          <input
            type="text"
            name="state"
            value={address.state}
            onChange={handleChange}
            placeholder="Enter state"
            required
          />

          <label>Pincode</label>
          <input
            type="text"
            name="pincode"
            value={address.pincode}
            onChange={handleChange}
            placeholder="6-digit pincode"
            pattern="[0-9]{6}"
            maxLength="6"
            required
          />

          <h3>Payment Method</h3>

          <div className="cod-option">
            <input type="radio" checked readOnly />
            <span>Cash on Delivery (COD)</span>
          </div>

          <button type="submit" className="place-order-button">
            PLACE YOUR ORDER
          </button>

        </form>

        <div className="order-summary">
          <h3>Order Summary</h3>

          {cartItems.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>
                ₹{item.price * item.quantity}
              </strong>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <span>Total Amount</span>
            <strong>₹{total}</strong>
          </div>

          <button
            className="back-cart-button"
            onClick={onBackToCart}
            type="button"
          >
            ← BACK TO CART
          </button>
        </div>

      </div>
    </section>
  );
}

export default Checkout;
