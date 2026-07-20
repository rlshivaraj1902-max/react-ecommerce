import { Link } from "react-router-dom";

function Navbar({ cart, isLoggedIn, setIsLoggedIn }) {
  const handleLogout = () => {
    setIsLoggedIn(false);

    alert("Logged Out Successfully!");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">ShopEase</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/Product">Product</Link>
        </li>

        <li>
          <Link to="/Cart">Cart ({cart.length})</Link>
        </li>
        <li>
          <Link to="/Checkout">Checkout</Link>
        </li>

        {isLoggedIn ? (
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
        ) : (
          <li>
            <Link to="/Login">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
