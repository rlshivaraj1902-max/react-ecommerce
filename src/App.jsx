import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import Navbar from "C:/Users/Shiva/react-ecommerce/src/Components/Navbar";
import Home from "C:/Users/Shiva/react-ecommerce/src/Pages/Home";
import Product from "C:/Users/Shiva/react-ecommerce/src/Pages/Product";
import Cart from "C:/Users/Shiva/react-ecommerce/src/Pages/Cart";
import { useEffect, useState, useCallback } from "react";
import ProductDetails from "C:/Users/Shiva/react-ecommerce/src/Pages/ProductDetails";
import Checkout from "C:/Users/Shiva/react-ecommerce/src/Pages/Checkout";
import Login from "C:/Users/Shiva/react-ecommerce/src/Pages/Login";
import ProtectedRoute from "C:/Users/Shiva/react-ecommerce/src/Components/ProtectedRoute";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart
  const addToCart = useCallback((product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      } else {
        return [
          ...prevCart,
          {
            ...product,
            quantity: 1,
          },
        ];
      }
    });
  }, []);

  // Increase quantity
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item,
    );

    setCart(updatedCart);
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item,
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  // Remove product
  const removeFromCart = (id) => {
    const updatedCart = cart.filter((product) => product.id !== id);

    setCart(updatedCart);
  };

  return (
    <BrowserRouter>
      <Navbar
        cart={cart}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/Product" element={<Product addToCart={addToCart} />} />

        <Route
          path="/Cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          }
        />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route
          path="/Checkout"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Checkout cart={cart} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
