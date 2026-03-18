import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Smartphone, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart, setIsCartOpen } = useAppContext();
  const location = useLocation();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        
        {/* Brand */}
        <Link to="/" className="nav-brand">
          <div className="bg-primary text-white p-1 rounded-lg">
            <ShoppingBag size={24} />
          </div>
          VibeIt.LK
        </Link>
        
        {/* Center Links */}
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/products" className={`nav-link ${isActive('/products')}`}>Products</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`}>About Us</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link to="/admin-login" className="btn-icon text-gray hover:text-primary transition-colors flex items-center justify-center">
            <User size={24} />
          </Link>
          
          <button 
            className="btn-icon cart-icon-wrapper btn-scale"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={24} className="text-gray" />
            {totalItems > 0 && <span className="cart-badge animate-scale-in">{totalItems}</span>}
          </button>
          
          <button 
            className="btn-icon md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'md:none' }} // simple inline handle
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{ position: 'absolute', top: '80px', left: 0, right: 0, backgroundColor: 'var(--white)', padding: '1rem', borderBottom: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-md)', display: 'flex', flexDirection: 'column', gap: '1rem' }} className="animate-slide-up">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="nav-link">Home</Link>
          <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="nav-link">Products</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="nav-link">About Us</Link>
          <Link to="/admin-login" onClick={() => setMobileMenuOpen(false)} className="nav-link text-primary mt-2 pt-2 border-t border-gray-100 font-bold">Admin Login</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
