
import React, { useState } from 'react';

import {
  FaSearch,
  FaUser,
  FaShoppingBag,
  FaBoxOpen,
  FaHeart,
  FaHome,
} from 'react-icons/fa';

function Navbar({
  cartCount = 0,
  onCartClick,
  onOrdersClick,
  onWishlistClick,
  onHomeClick,
  onLoginClick,
  onLogout,
  currentUser,
  searchQuery = '',
  onSearchChange,
  onSearchSubmit,
}) {
  const [showAccount, setShowAccount] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit?.();
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white px-4 py-3 shadow-sm">
      <div className="container-fluid">

        <a
          className="navbar-brand fw-bold fs-3"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onHomeClick?.();
          }}
        >
          SOLESTREET.
        </a>

        <button
          className="navbar-action home-nav-button"
          onClick={onHomeClick}
        >
          <FaHome />
          <span>HOME</span>
        </button>

        <form
          className="d-flex mx-auto search-bar"
          onSubmit={handleSubmit}
        >
          <input
            type="search"
            placeholder="Search sneakers, sports shoes..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />

          <button type="submit" aria-label="Search">
            <FaSearch />
          </button>
        </form>

        <div className="d-flex align-items-center gap-3">

          {/* USER ACCOUNT */}
          <div style={{ position: 'relative' }}>

            {currentUser ? (
              <>
                <button
                  type="button"
                  className="navbar-action my-orders-link"
                  onClick={() => setShowAccount(!showAccount)}
                >
                  <FaUser size={19} />
                  <span>Hi, {currentUser.name}</span>
                </button>

                {showAccount && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '45px',
                      right: 0,
                      width: '260px',
                      background: 'white',
                      padding: '20px',
                      borderRadius: '10px',
                      boxShadow: '0 5px 20px rgba(0,0,0,0.15)',
                      border: '1px solid #eee',
                      zIndex: 1000,
                    }}
                  >
                    <h5 style={{ fontWeight: '800' }}>
                      MY ACCOUNT
                    </h5>

                    <hr />

                    <p>
                      <strong>Name:</strong> {currentUser.name}
                    </p>

                    <p style={{ overflowWrap: 'anywhere' }}>
                      <strong>Email:</strong> {currentUser.email}
                    </p>

                    <p>
                      <strong>Mobile:</strong> {currentUser.mobile}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setShowAccount(false);
                        onLogout?.();
                      }}
                      style={{
                        width: '100%',
                        padding: '10px',
                        background: '#172337',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      LOGOUT
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                className="navbar-action my-orders-link"
                onClick={onLoginClick}
              >
                <FaUser size={19} />
                <span>Login</span>
              </button>
            )}

          </div>

          {/* MY ORDERS */}
          <button
            type="button"
            className="navbar-action my-orders-link"
            onClick={onOrdersClick}
          >
            <FaBoxOpen />
            <span>My Orders</span>
          </button>

          {/* WISHLIST */}
          <button
            type="button"
            className="navbar-action wishlist-nav-button"
            onClick={onWishlistClick}
          >
            <FaHeart />
            <span>Wishlist</span>
          </button>

          {/* CART */}
          <button
            type="button"
            onClick={onCartClick}
            className="cart-icon-button position-relative"
          >
            <FaShoppingBag size={22} />

            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
