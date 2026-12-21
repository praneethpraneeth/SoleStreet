
import React from 'react';
import './Products.css';

const products = [
  // MEN - 3 PRODUCTS
  {
    id: 1,
    name: 'Premium Running Sneakers',
    category: 'men',
    price: 2499,
    oldPrice: 3999,
    rating: '★★★★★',
    offer: '38% OFF',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600',
  },
  {
    id: 2,
    name: 'Classic Leather Shoes',
    category: 'men',
    price: 2999,
    oldPrice: 4499,
    rating: '★★★★☆',
    offer: '33% OFF',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600',
  },
  {
    id: 3,
    name: 'Men Casual Sneakers',
    category: 'men',
    price: 1899,
    oldPrice: 2999,
    rating: '★★★★☆',
    offer: '37% OFF',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600',
  },

  // WOMEN - 3 PRODUCTS
  {
    id: 4,
    name: 'Women Fashion Sneakers',
    category: 'women',
    price: 2199,
    oldPrice: 3499,
    rating: '★★★★★',
    offer: '37% OFF',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600',
  },
  {
    id: 5,
    name: 'Women Classic Shoes',
    category: 'women',
    price: 1799,
    oldPrice: 2799,
    rating: '★★★★☆',
    offer: '35% OFF',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600',
  },
  {
    id: 6,
    name: 'Women Comfort Sneakers',
    category: 'women',
    price: 2499,
    oldPrice: 3999,
    rating: '★★★★★',
    offer: '38% OFF',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },

  // SPORTS - 3 PRODUCTS
  {
    id: 7,
    name: 'Sports Training Shoes',
    category: 'sports',
    price: 2799,
    oldPrice: 4499,
    rating: '★★★★★',
    offer: '38% OFF',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600',
  },
  {
    id: 8,
    name: 'Professional Running Shoes',
    category: 'sports',
    price: 3299,
    oldPrice: 4999,
    rating: '★★★★☆',
    offer: '34% OFF',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
  },
  {
    id: 9,
    name: 'Gym Workout Sneakers',
    category: 'sports',
    price: 2399,
    oldPrice: 3599,
    rating: '★★★★☆',
    offer: '33% OFF',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600',
  },

  // CASUAL - 3 PRODUCTS
  {
    id: 10,
    name: 'Classic Casual Sneakers',
    category: 'casual',
    price: 1999,
    oldPrice: 2999,
    rating: '★★★★☆',
    offer: '33% OFF',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600',
  },
  {
    id: 11,
    name: 'Everyday Comfort Shoes',
    category: 'casual',
    price: 1799,
    oldPrice: 2499,
    rating: '★★★★★',
    offer: '28% OFF',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600',
  },
  {
    id: 12,
    name: 'Street Style Sneakers',
    category: 'casual',
    price: 2299,
    oldPrice: 3499,
    rating: '★★★★☆',
    offer: '34% OFF',
    image: 'https://images.unsplash.com/photo-1520256862855-398228c41684?w=600',
  },
];

function Products({
  cartItems = [],
  onAddToCart,
  onIncrease,
  onDecrease,
  searchQuery = '',
  wishlistItems = [],
  onToggleWishlist,
  onViewDetails,
  selectedCategory = 'all',
}) {
  // FILTER BY CATEGORY AND SEARCH
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(
        searchQuery.trim().toLowerCase()
      );

    return matchesCategory && matchesSearch;
  });

  const categoryTitles = {
    all: 'ALL FOOTWEAR',
    men: "MEN'S FOOTWEAR",
    women: "WOMEN'S FOOTWEAR",
    sports: 'SPORTS SHOES',
    casual: 'CASUAL SNEAKERS',
  };

  return (
    <section className="products-section" id="collections">

      <h2>
        {categoryTitles[selectedCategory] || 'ALL FOOTWEAR'}
      </h2>

      <p>Find your perfect pair at SoleStreet.</p>

      {searchQuery.trim() !== '' && (
        <p>
          Search results for: <strong>{searchQuery}</strong>
        </p>
      )}

      <div className="products-grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => {
            const cartItem = cartItems.find(
              (item) => item.id === product.id
            );

            const quantity = cartItem ? cartItem.quantity : 0;

            const isWishlisted = wishlistItems.some(
              (item) => item.id === product.id
            );

            return (
              <div className="product-card" key={product.id}>

                <span className="product-offer">
                  {product.offer}
                </span>

                <button
                  type="button"
                  className={`wishlist-heart-button ${
                    isWishlisted ? 'active' : ''
                  }`}
                  onClick={() => onToggleWishlist(product)}
                >
                  {isWishlisted ? '♥' : '♡'}
                </button>

                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="product-info">

                  <h3>{product.name}</h3>

                  <p className="product-rating">
                    {product.rating}
                  </p>

                  <div className="product-price">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                  </div>

                  <button
                    className="view-details-button"
                    onClick={() => onViewDetails(product)}
                  >
                    VIEW DETAILS
                  </button>

                  {quantity === 0 ? (
                    <button
                      className="product-button"
                      onClick={() => onAddToCart(product)}
                    >
                      ADD TO CART
                    </button>
                  ) : (
                    <div className="product-quantity">

                      <button
                        onClick={() => onDecrease(product.id)}
                      >
                        −
                      </button>

                      <span>{quantity}</span>

                      <button
                        onClick={() => onIncrease(product.id)}
                      >
                        +
                      </button>

                    </div>
                  )}

                </div>
              </div>
            );
          })
        ) : (
          <div className="no-products">
            <h3>No products found!</h3>
            <p>Try another search or category.</p>
          </div>
        )}

      </div>
    </section>
  );
}

export default Products;
