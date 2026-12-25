
import React, { useEffect, useState } from 'react';

import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import Products from './components/Products.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import MyOrders from './components/MyOrders.jsx';
import Wishlist from './components/Wishlist.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import Login from './components/Login.jsx';
import Footer from './components/Footer.jsx';

// GET SAVED USER
function getStoredUser() {
  try {
    const user = JSON.parse(
      localStorage.getItem('solestreet_current_user') || 'null'
    );

    if (user && typeof user.email === 'string' && user.email.trim()) {
      return user;
    }

    return null;
  } catch {
    return null;
  }
}

// GET WISHLIST FOR PARTICULAR USER
function getUserWishlist(user) {
  if (!user?.email) return [];

  const email = user.email.trim().toLowerCase();

  try {
    return JSON.parse(
      localStorage.getItem(`solestreet_wishlist_${email}`) || '[]'
    );
  } catch {
    return [];
  }
}

function App() {
  // CART
  const [cartItems, setCartItems] = useState([]);

  // RESTORE LOGGED-IN USER AFTER REFRESH
  const [currentUser, setCurrentUser] = useState(() => getStoredUser());

  // FIRST VISIT LOGIN, EXISTING SESSION HOME
  const [currentPage, setCurrentPage] = useState(() =>
    getStoredUser() ? 'home' : 'login'
  );

  const [orderDetails, setOrderDetails] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // LOAD ALL ORDERS
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('solestreet_orders') || '[]'
      );
    } catch {
      return [];
    }
  });

  // LOAD WISHLIST FOR SAVED USER
  const [wishlistItems, setWishlistItems] = useState(
    () => getUserWishlist(getStoredUser())
  );

  // SAVE ORDERS
  useEffect(() => {
    localStorage.setItem(
      'solestreet_orders',
      JSON.stringify(orders)
    );
  }, [orders]);

  // SAVE WISHLIST SEPARATELY FOR EACH EMAIL
  useEffect(() => {
    if (!currentUser?.email) return;

    const email = currentUser.email.trim().toLowerCase();

    localStorage.setItem(
      `solestreet_wishlist_${email}`,
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems, currentUser]);

  // ADD PRODUCT TO CART
  const handleAddToCart = (product) => {
    setCartItems((items) => {
      const existing = items.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize
      );

      if (existing) {
        return items.map((item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...items,
        { ...product, quantity: 1 },
      ];
    });
  };

  // INCREASE QUANTITY
  const handleIncrease = (id, selectedSize) => {
    setCartItems((items) => {
      let updated = false;

      return items.map((item) => {
        if (
          item.id === id &&
          !updated &&
          item.selectedSize === selectedSize
        ) {
          updated = true;

          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      });
    });
  };

  // DECREASE QUANTITY
  const handleDecrease = (id, selectedSize) => {
    setCartItems((items) => {
      let updated = false;

      return items
        .map((item) => {
          if (
            item.id === id &&
            !updated &&
            item.selectedSize === selectedSize
          ) {
            updated = true;

            return {
              ...item,
              quantity: item.quantity - 1,
            };
          }

          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // ADD OR REMOVE WISHLIST
  const handleToggleWishlist = (product) => {
    setWishlistItems((items) => {
      const existing = items.some(
        (item) => item.id === product.id
      );

      if (existing) {
        return items.filter(
          (item) => item.id !== product.id
        );
      }

      return [...items, product];
    });
  };

  // REMOVE FROM WISHLIST
  const handleRemoveWishlist = (id) => {
    setWishlistItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  // LOGIN / REGISTER SUCCESS
  const handleLoginSuccess = (user) => {
    const email = user.email.trim().toLowerCase();

    const updatedUser = {
      ...user,
      email,
    };

    // SAVE CURRENT USER
    localStorage.setItem(
      'solestreet_current_user',
      JSON.stringify(updatedUser)
    );

    // LOAD THAT USER'S WISHLIST
    const savedWishlist = getUserWishlist(updatedUser);

    setCurrentUser(updatedUser);
    setWishlistItems(savedWishlist);

    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentPage('home');
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('solestreet_current_user');

    setCurrentUser(null);
    setWishlistItems([]);
    setCartItems([]);
    setOrderDetails(null);
    setSelectedProduct(null);

    setCurrentPage('login');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  // CART COUNT
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // PLACE ORDER
  const handlePlaceOrder = (address) => {
    if (!currentUser) {
      alert('Please login before placing an order.');
      setCurrentPage('login');
      return;
    }

    if (cartItems.length === 0) return;

    const total = cartItems.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    // SAVE ORDER WITH USER EMAIL
    const newOrder = {
      orderId: `SS${Date.now()}`,
      userEmail: currentUser.email.trim().toLowerCase(),
      items: [...cartItems],
      total,
      address,
      paymentMethod: 'Cash on Delivery',
      orderDate: new Date().toLocaleDateString('en-IN'),
      status: 'Confirmed',
    };

    setOrderDetails(newOrder);

    setOrders((previousOrders) => [
      newOrder,
      ...previousOrders,
    ]);

    setCartItems([]);
    setCurrentPage('confirmation');
  };

  // CURRENT USER EMAIL
  const currentEmail = currentUser?.email
    ?.trim()
    .toLowerCase();

  // SHOW ONLY CURRENT USER ORDERS
  const userOrders = orders.filter(
    (order) =>
      order.userEmail?.trim().toLowerCase() === currentEmail
  );

  // HOME PAGE
  const renderHome = () => (
    <>
      <Hero />

      <Categories
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          setCurrentPage('home');
        }}
      />

      <Products
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        searchQuery={searchQuery}
        wishlistItems={wishlistItems}
        onToggleWishlist={handleToggleWishlist}
        onViewDetails={(product) => {
          setSelectedProduct(product);
          setCurrentPage('details');
        }}
        selectedCategory={selectedCategory}
      />
    </>
  );

  return (
    <>
      {/* NAVBAR - HIDDEN ON LOGIN PAGE */}
      {currentPage !== 'login' && (
        <Navbar
          cartCount={cartCount}
          currentUser={currentUser}
          onCartClick={() => setCurrentPage('cart')}
          onOrdersClick={() => setCurrentPage('orders')}
          onWishlistClick={() => setCurrentPage('wishlist')}
          onHomeClick={() => {
            setCurrentPage('home');
            setSelectedCategory('all');
            setSearchQuery('');
          }}
          onLoginClick={() => setCurrentPage('login')}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => setCurrentPage('home')}
        />
      )}

      {/* LOGIN AND REGISTER */}
      {currentPage === 'login' && (
        <Login
          onAuthSuccess={handleLoginSuccess}
        />
      )}

      {/* HOME */}
      {currentPage === 'home' && renderHome()}

      {/* CART */}
      {currentPage === 'cart' && (
        <Cart
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onContinueShopping={() => setCurrentPage('home')}
          onCheckout={() => setCurrentPage('checkout')}
        />
      )}

      {/* CHECKOUT */}
      {currentPage === 'checkout' && (
        <Checkout
          cartItems={cartItems}
          onPlaceOrder={handlePlaceOrder}
          onBackToCart={() => setCurrentPage('cart')}
        />
      )}

      {/* MY ORDERS - EMAIL WISE */}
      {currentPage === 'orders' && (
        <MyOrders
          orders={userOrders}
          onContinueShopping={() => setCurrentPage('home')}
        />
      )}

      {/* WISHLIST - EMAIL WISE */}
      {currentPage === 'wishlist' && (
        <Wishlist
          wishlistItems={wishlistItems}
          onRemove={handleRemoveWishlist}
          onAddToCart={handleAddToCart}
          onContinueShopping={() => setCurrentPage('home')}
        />
      )}

      {/* PRODUCT DETAILS */}
      {currentPage === 'details' && (
        <ProductDetails
          product={selectedProduct}
          onBack={() => setCurrentPage('home')}
          onAddToCart={(product) => {
            handleAddToCart(product);
            setCurrentPage('cart');
          }}
        />
      )}

      {/* ORDER RECEIPT */}
      {currentPage === 'confirmation' && orderDetails && (
        <section
          style={{
            background: '#f3f4f6',
            minHeight: '85vh',
            padding: '50px 15px',
          }}
        >
          <div
            style={{
              maxWidth: '750px',
              margin: 'auto',
              background: '#ffffff',
              padding: '35px',
              borderRadius: '12px',
              boxShadow: '0 5px 25px rgba(0,0,0,0.10)',
              border: '1px solid #e5e7eb',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px',
                borderBottom: '2px solid #eeeeee',
                paddingBottom: '20px',
              }}
            >
              <h2
                style={{
                  fontWeight: '900',
                  color: '#172337',
                }}
              >
                SOLESTREET.
              </h2>

              <strong>ORDER RECEIPT</strong>
            </div>

            <div
              style={{
                textAlign: 'center',
                padding: '25px',
                background: '#f0fff4',
                borderRadius: '8px',
                marginTop: '25px',
              }}
            >
              <h1 style={{ color: '#16a34a' }}>✓</h1>

              <h2 style={{ color: '#15803d' }}>
                Order Placed Successfully!
              </h2>

              <p>Thank you for shopping with SoleStreet.</p>
            </div>

            <h3>Order Information</h3>

            <p>
              <strong>Order ID:</strong> {orderDetails.orderId}
            </p>

            <p>
              <strong>Order Date:</strong> {orderDetails.orderDate}
            </p>

            <p>
              <strong>Status:</strong> {orderDetails.status}
            </p>

            <hr />

            <h3>Ordered Products</h3>

            {orderDetails.items.map((item, index) => (
              <div
                key={`${item.id}-${item.selectedSize ?? 'standard'}-${index}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '15px',
                  padding: '15px 0',
                  borderBottom: '1px solid #eee',
                }}
              >
                <div>
                  <strong>{item.name}</strong>

                  <p>
                    ₹{item.price.toLocaleString('en-IN')} × {item.quantity}
                    {item.selectedSize &&
                      ` | Size: ${item.selectedSize}`}
                  </p>
                </div>

                <strong>
                  ₹{(
                    item.price * item.quantity
                  ).toLocaleString('en-IN')}
                </strong>
              </div>
            ))}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '20px 0',
                fontSize: '21px',
              }}
            >
              <strong>Total Amount</strong>

              <strong style={{ color: '#c45500' }}>
                ₹{orderDetails.total.toLocaleString('en-IN')}
              </strong>
            </div>

            <hr />

            <h3>Delivery Address</h3>

            <strong>{orderDetails.address.fullName}</strong>

            <p>{orderDetails.address.address}</p>

            <p>
              {orderDetails.address.city},{' '}
              {orderDetails.address.state} -{' '}
              {orderDetails.address.pincode}
            </p>

            <p>Mobile: {orderDetails.address.mobile}</p>

            <hr />

            <div
              style={{
                background: '#fff8e7',
                padding: '18px',
                borderRadius: '8px',
              }}
            >
              <h3>Payment Details</h3>

              <strong>Cash on Delivery</strong>

              <p>Pay when your order is delivered.</p>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                marginTop: '30px',
              }}
            >
              <button
                onClick={() => setCurrentPage('orders')}
                style={{
                  background: '#172337',
                  color: 'white',
                  border: 'none',
                  padding: '14px 25px',
                  borderRadius: '25px',
                  fontWeight: '800',
                  cursor: 'pointer',
                }}
              >
                VIEW MY ORDERS
              </button>

              <button
                onClick={() => setCurrentPage('home')}
                style={{
                  background: '#ffd814',
                  border: 'none',
                  padding: '14px 25px',
                  borderRadius: '25px',
                  fontWeight: '800',
                  cursor: 'pointer',
                }}
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      {currentPage !== 'login' && <Footer />}
    </>
  );
}

export default App;
