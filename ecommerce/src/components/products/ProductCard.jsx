import React from 'react';
import { ShoppingCart, MessageCircle, PhoneCall } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useAppContext();

  // WhatsApp Message Generator
  const handleWhatsAppOrder = () => {
    const message = `Hi, I want to order: ${product.name} - Rs.${product.price}`;
    const encoded = encodeURIComponent(message);
    const phoneNumber = "1234567890"; // Dummy test number -> replace with real
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
  };

  const handleCallOrder = () => {
    const phoneNumber = "1234567890";
    window.open(`tel:${phoneNumber}`, '_self');
  };

  return (
    <div className="product-card hover-lift animate-fade-in">
      <div className="product-image-container">
        {product.discount > 0 && (
          <span className="discount-badge">{product.discount}% OFF</span>
        )}
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </div>
      
      <div className="product-content">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-price-row">
          <span className="price">${parseFloat(product.price).toFixed(2)}</span>
          {product.discount > 0 && (
            <span className="price-original">
              ${(product.price / (1 - product.discount/100)).toFixed(2)}
            </span>
          )}
        </div>

        <div className="product-actions mt-auto">
          <button 
            className="btn btn-primary w-full" 
            onClick={() => addToCart(product)}
            style={{ width: '100%' }}
          >
            <ShoppingCart size={18} /> Add to Cart
          </button>
          
          <div className="action-row">
            <button 
              className="btn btn-whatsapp" 
              onClick={handleWhatsAppOrder}
            >
              <MessageCircle size={18} /> WhatsApp
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={handleCallOrder}
              style={{ backgroundColor: 'var(--blue-50)', color: 'var(--blue-600)', borderColor: 'var(--blue-200)' }}
            >
              <PhoneCall size={18} /> Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
