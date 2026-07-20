import { useState } from "react";

function Checkout({ cart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const totalPrice = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Order Placed Successfully!");

    console.log({
      name,
      email,
      address,
      phone,
      cart,
    });
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <h2>Total : ₹{totalPrice.toFixed(2)}</h2>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
