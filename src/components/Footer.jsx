
import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="sole-footer">
      <h2>SOLESTREET.</h2>

      <p>Step Into Your Style!</p>

      <div className="footer-divider"></div>

      <p className="copyright-text">
        © {new Date().getFullYear()} SoleStreet.
        All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
