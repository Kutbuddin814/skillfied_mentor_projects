import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Initialize state with a descriptive defensive block to protect against corrupted browser caches
  const [cart, setCart] = useState(() => {
    try {
      const persistedCart = localStorage.getItem("cart");
      return persistedCart ? JSON.parse(persistedCart) : [];
    } catch (error) {
      console.error("STATE_HYDRATION_FAILURE [CART]:", error);
      return [];
    }
  });

  // Synchronize state mutations to local browser storage vectors asynchronously
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.error("STATE_PERSISTENCE_EXCEPTION [CART]:", error);
    }
  }, [cart]);

  const addToCart = (product) => {
    // Functional tracking updates protect memory arrays from rapid batch update race bugs
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item._id === product._id);

      if (exists) {
        return prevCart.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== id));
  };

  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item._id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // Provide explicit state clear triggers for checking out smoothly
  const clearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem("cart");
    } catch (error) {
      console.error("STATE_DESTRUCTION_EXCEPTION [CART]:", error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart, // Exposed to match multi-view transactional clearance dependencies
        addToCart,
        removeFromCart,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};