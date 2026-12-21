
import React from 'react';
import './Wishlist.css';

function Wishlist({
  wishlistItems,
  onRemove,
  onAddToCart,
  onContinueShopping,
}) {
  return (
    <section className="wishlist-section">
      <h2>MY WISHLIST ❤️</h2>

      <p className="wishlist-subtitle">
        Your favourite footwear, all in one place.
      </p>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <h3>Your Wishlist is Empty!</h3>
          <p>Save your favourite sneakers here.</p>

          <button onClick={onContinueShopping}>
            EXPLORE PRODUCTS
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div className="wishlist-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <strong>₹{item.price.toLocaleString('en-IN')}</strong>

              <button
                className="wishlist-add-button"
                onClick={() => onAddToCart(item)}
              >
                ADD TO CART
              </button>

              <button
                className="wishlist-remove-button"
                onClick={() => onRemove(item.id)}
              >
                ❤️ REMOVE FROM WISHLIST
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;
