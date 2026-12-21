
import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="hero-label">WELCOME TO SOLESTREET</p>

        <h1>
          FIND YOUR
          <br />
          PERFECT PAIR.
        </h1>

        <p className="hero-description">
          Discover the latest sneakers and footwear.
          Style, comfort and quality for every step.
        </p>

        
          EXPLORE OUR COLLECTION 
        
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
          alt="Stylish sneaker"
        />
      </div>
    </section>
  );
}

export default Hero;
