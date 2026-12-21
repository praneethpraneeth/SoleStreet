
import React from 'react';
import './Cart.css';

function Cart({
  cartItems,
  onIncrease,
  onDecrease,
  onContinueShopping,
  onCheckout,
}) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section">
      <h2>YOUR SHOPPING CART</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty!</h3>
          <p>Discover your favourite footwear at SoleStreet.</p>

          <button onClick={onContinueShopping}>
            CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                className="cart-item"
                key={`${item.id}-${item.selectedSize ?? 'standard'}`}
              >
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  <p>₹{item.price.toLocaleString('en-IN')}</p>

                  {item.selectedSize && (
                    <p>Size: {item.selectedSize}</p>
                  )}

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        onDecrease(item.id, item.selectedSize)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        onIncrease(item.id, item.selectedSize)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>
              Subtotal: ₹{total.toLocaleString('en-IN')}
            </h3>
          </div>

          <div className="cart-actions">
            <button
              className="continue-shopping"
              onClick={onContinueShopping}
            >
              ← CONTINUE SHOPPING
            </button>

            <button
              className="checkout-button"
              onClick={onCheckout}
            >
              PROCEED TO CHECKOUT →
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
