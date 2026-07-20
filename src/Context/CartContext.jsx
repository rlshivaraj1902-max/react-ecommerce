import { createContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  //Every component connected to the Provider can access the data.
  const [cart, setCart] = useState([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
