import React, { createContext, useState, useEffect, useContext } from 'react';
import initialProducts from '../data/initialProducts.json';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Products State
  const [products, setProducts] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(err => console.error('Error fetching products:', err));
  }, []);

  // Cart State
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('ecommerce_cart');
      if (savedCart && savedCart !== 'undefined' && savedCart !== 'null') {
        return JSON.parse(savedCart);
      }
    } catch (e) {
      console.error('Failed to parse cart from local storage', e);
    }
    return [];
  });

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);

  // (No local storage sync needed for products since they are in DB)

  // Sync cart to local storage on change
  useEffect(() => {
    localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  }, [cart]);

  // Cart Actions
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, amount) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          const newQuantity = item.quantity + amount;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  // Product Actions (Admin)
  const addProduct = async (product) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
      });
      if (res.ok) {
        const data = await res.json();
        setProducts([...products, { ...product, id: data.id }]);
      } else {
        alert('Failed to add product (Check admin login status)');
      }
    } catch (e) { console.error('Error adding product', e); }
  };

  const updateProduct = async (updatedProduct) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/products/${updatedProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedProduct)
      });
      if (res.ok) {
        setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
      } else {
        alert('Failed to update product (Check admin login status)');
      }
    } catch (e) { console.error('Error updating product', e); }
  };

  const deleteProduct = async (productId) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== productId));
      } else {
        alert('Failed to delete product (Check admin login status)');
      }
    } catch (e) { console.error('Error deleting product', e); }
  };

  const categories = ["Accessories", "Dresses", "Tech Gadgets", "Watches"];

  return (
    <AppContext.Provider
      value={{
        products,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addProduct,
        updateProduct,
        deleteProduct,
        categories
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
