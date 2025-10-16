import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };

    case 'APPLY_COUPON':
      return {
        ...state,
        coupon: action.payload
      };

    case 'REMOVE_COUPON':
      return {
        ...state,
        coupon: null
      };

    case 'SET_CART':
      return {
        ...state,
        items: action.payload.items || [],
        coupon: action.payload.coupon || null
      };

    default:
      return state;
  }
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    coupon: null
  });

  // Load cart from localStorage or Firestore
  useEffect(() => {
    if (!user) {
      // Clear cart when user logs out
      dispatch({ type: 'CLEAR_CART' });
      // Load from localStorage for guest users
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          if (parsedCart.items && Array.isArray(parsedCart.items)) {
            dispatch({ type: 'SET_CART', payload: parsedCart });
          }
        } catch (error) {
          console.error('Error parsing cart from localStorage:', error);
        }
      }
      return;
    }

    // Load from Firestore for authenticated users
    const unsubscribe = onSnapshot(doc(db, 'carts', user.id), (doc) => {
      if (doc.exists()) {
        const cartData = doc.data();
        if (cartData.items && Array.isArray(cartData.items)) {
          dispatch({ type: 'SET_CART', payload: cartData });
        }
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Save cart to Firestore or localStorage (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (user) {
        setDoc(doc(db, 'carts', user.id), state, { merge: true }).catch(console.error);
      } else {
        localStorage.setItem('cart', JSON.stringify(state));
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [state, user]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    if (user) {
      setDoc(doc(db, 'carts', user.id), { items: [], coupon: null });
    }
  };

  const applyCoupon = (coupon) => {
    dispatch({ type: 'APPLY_COUPON', payload: coupon });
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
  };

  const getCartTotal = () => {
    const subtotal = state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const discount = state.coupon ? subtotal * (state.coupon.discount / 100) : 0;
    const tax = (subtotal - discount) * 0.1; // 10% tax
    return {
      subtotal,
      discount,
      tax,
      total: subtotal - discount + tax
    };
  };

  const getCartItemsCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      getCartTotal,
      getCartItemsCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
