import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);

  // Load wishlist from Firestore when user logs in
  useEffect(() => {
    if (!user) {
      // Load from localStorage for guest users
      const savedWishlist = localStorage.getItem('wishlist');
      if (savedWishlist) {
        setWishlistItems(JSON.parse(savedWishlist));
      }
      return;
    }

    // Load from Firestore for authenticated users
    const unsubscribe = onSnapshot(doc(db, 'wishlists', user.id), (doc) => {
      if (doc.exists()) {
        setWishlistItems(doc.data().items || []);
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Save wishlist to Firestore or localStorage
  useEffect(() => {
    if (user) {
      setDoc(doc(db, 'wishlists', user.id), { items: wishlistItems }, { merge: true });
    } else {
      localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, user]);

  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      if (prev.find(item => item.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    if (user) {
      setDoc(doc(db, 'wishlists', user.id), { items: [] });
    }
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      clearWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};
