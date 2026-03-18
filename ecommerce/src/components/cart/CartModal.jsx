import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const CartModal = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity } = useAppContext();

  if (!isCartOpen) return null;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    let message = `Hello, I want to order the following items from the cart:\n\n`;
    cart.forEach(item => {
      message += `- ${item.name} x${item.quantity} ($${(item.price * item.quantity).toFixed(2)})\n`;
    });
    message += `\n*Total: $${total.toFixed(2)}*`;
    
    const encoded = encodeURIComponent(message);
    const phoneNumber = "1234567890";
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
  };

  return (
    <div className="modal-overlay">
      <div className="cart-sidebar animate-slide-in-right">
        <div className="cart-header">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="text-primary" /> Shopping Cart
          </h2>
          <button className="btn-icon" onClick={() => setIsCartOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-center" style={{ height: '100%' }}>
              <div className="bg-gray-100 p-4 rounded-full mb-4">
                <ShoppingBag size={48} className="text-gray-300" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Your cart is empty</h3>
              <p className="text-gray-500">Looks like you haven't added any products to your cart yet.</p>
              <button 
                className="btn btn-primary mt-6" 
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.map(item => (
                <div key={item.id} className="cart-item animate-fade-in">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-medium text-gray-800 line-clamp-2">{item.name}</h4>
                      <button 
                        onClick={() => removeFromCart(item.id)} 
                        className="text-gray-400 hover:text-danger"
                      >
                        <X size={18} />
                      </button>
                    </div>
                    <p className="text-primary font-bold mb-2">${item.price.toFixed(2)}</p>
                    <div className="qty-controls">
                      <button 
                        className="qty-btn" 
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 font-medium text-sm">{item.quantity}</span>
                      <button 
                        className="qty-btn" 
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">Total ({totalItems} items)</span>
              <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
            <button 
              className="btn btn-whatsapp w-full mb-3" 
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
              onClick={handleWhatsAppCheckout}
            >
              Order via WhatsApp
            </button>
            <p className="text-center text-xs text-gray-500">
              *Checkout works via direct WhatsApp message
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
