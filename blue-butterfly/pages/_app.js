import '../styles/globals.css';
import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { getCart, saveCart, getWishlist, saveWishlist, getProducts, saveProducts, DEFAULT_PRODUCTS } from '../lib/store';

export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export default function App({ Component, pageProps }) {
  const [products, setProductsState] = useState([]);
  const [cart, setCartState] = useState([]);
  const [wishlist, setWishlistState] = useState([]);
  const [notif, setNotif] = useState({ show: false, msg: '', icon: '' });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setProductsState(getProducts());
    setCartState(getCart());
    setWishlistState(getWishlist());
  }, []);

  const notify = useCallback((icon, msg) => {
    setNotif({ show: true, msg, icon });
    setTimeout(() => setNotif(n => ({ ...n, show: false })), 3000);
  }, []);

  const setProducts = useCallback((p) => {
    const list = typeof p === 'function' ? p(products) : p;
    setProductsState(list);
    saveProducts(list);
  }, [products]);

  const addToCart = useCallback((product, size, color, qty = 1) => {
    setCartState(prev => {
      const key = `${product.id}-${size}-${color}`;
      const exists = prev.find(i => i.key === key);
      const price = product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price;
      let next;
      if (exists) {
        next = prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
      } else {
        next = [...prev, { key, id: product.id, name: product.name, price, size, color, qty, emoji: product.emoji || '👕', cat: product.cat }];
      }
      saveCart(next);
      return next;
    });
    notify('🛒', `${product.name} added to cart!`);
  }, [notify]);

  const removeFromCart = useCallback((key) => {
    setCartState(prev => {
      const next = prev.filter(i => i.key !== key);
      saveCart(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartState([]);
    saveCart([]);
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlistState(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      saveWishlist(next);
      return next;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      products, setProducts,
      cart, addToCart, removeFromCart, clearCart,
      wishlist, toggleWishlist,
      notify, cartOpen, setCartOpen,
    }}>
      <Component {...pageProps} />
      <div className={`notif-toast${notif.show ? ' show' : ''}`}>
        <span style={{ fontSize: '1.2rem' }}>{notif.icon}</span>
        <span>{notif.msg}</span>
      </div>
    </AppContext.Provider>
  );
}
