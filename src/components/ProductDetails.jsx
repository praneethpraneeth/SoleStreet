
import React, { useState } from 'react';
import './ProductDetails.css';

function ProductDetails({
  product,
  onBack,
  onAddToCart,
}) {
  const [selectedSize, setSelectedSize] = useState('');

  const sizes = [6, 7, 8, 9, 10];

  if (!product) {
    return <p>Product not found.</p>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select your shoe size!');
      return;
    }

    onAddToCart({
      ...product,
      selectedSize,
    });
  };

  return (
    <section className="product-details-section">

      <button
        className="back-button"
        onClick={onBack}
      >
        ← Back to Products
      </button>

      <div className="product-details-container">

        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">

          <h1>{product.name}</h1>

          <p className="details-rating">
            {product.rating}
          </p>

          <div className="details-price">
            <strong>₹{product.price.toLocaleString('en-IN')}</strong>
            <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>
            <span>{product.offer}</span>
          </div>

          <p className="details-description">
            Experience comfort, premium quality and modern style
            with SoleStreet footwear. Perfect for everyday use.
          </p>

          <h3>Select Shoe Size</h3>

          <div className="size-options">
            {sizes.map((size) => (
              <button
                key={size}
                className={
                  selectedSize === size
                    ? 'size-button selected'
                    : 'size-button'
                }
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          {selectedSize && (
            <p className="selected-size">
              Selected Size: {selectedSize}
            </p>
          )}

          <button
            className="details-add-button"
            onClick={handleAddToCart}
          >
            ADD TO CART
          </button>

          <p className="delivery-note">
            ✓ Cash on Delivery Available
          </p>

        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
