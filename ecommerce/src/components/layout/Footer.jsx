import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="nav-brand text-white mb-4">
            <ShoppingBag size={24} className="text-primary" />
            <span>VibeCommerce</span>
          </div>
          <p className="text-gray" style={{ maxWidth: '300px' }}>
            Your one-stop destination for premium modern products. Quality meets modern design.
          </p>
        </div>
        
        <div>
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/admin">Admin Dashboard</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="footer-title">Contact Us</h3>
          <ul className="footer-links flex flex-col gap-2">
            <li className="flex items-center gap-2"><Phone size={18} /> +123 456 7890</li>
            <li className="flex items-center gap-2"><Mail size={18} /> hello@vibecommerce.com</li>
            <li className="flex items-center gap-2"><MapPin size={18} /> 123 Blue Avenue, Tech City</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} VibeCommerce. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
