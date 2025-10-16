import React, { createContext, useContext, useState } from 'react';

const CartDrawerContext = createContext();

export const useCartDrawer = () => {
  const context = useContext(CartDrawerContext);
  if (!context) {
    throw new Error('useCartDrawer must be used within a CartDrawerProvider');
  }
  return context;
};

export const CartDrawerProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = () => setIsOpen(true);
  const closeDrawer = () => setIsOpen(false);
  const toggleDrawer = () => setIsOpen(!isOpen);

  return (
    <CartDrawerContext.Provider value={{
      isOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer
    }}>
      {children}
    </CartDrawerContext.Provider>
  );
};