function Cart({ cart, removeFromCart, increaseQuantity, decreaseQuantity }) {
  const totalPrice = cart.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>
      <h3>Total Items: {cart.length}</h3>s
      <h2>Total Price: ₹{totalPrice.toFixed(2)}</h2>
      {cart.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>

          <h2>₹{product.price}</h2>

          <div className="quantity-controls">
            <button onClick={() => decreaseQuantity(product.id)}>-</button>

            <span>{product.quantity}</span>

            <button onClick={() => increaseQuantity(product.id)}>+</button>
          </div>

          <button onClick={() => removeFromCart(product.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
