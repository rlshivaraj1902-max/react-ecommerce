import { memo } from "react";
const ProductCard = memo(function ProductCard({
  //When should you use React.memo()?  //Use React.memo() to prevent unnecessary re-renders of a component when its props haven't changed.
  title,
  price,
  image,
  rating,
  product,
  addToCart,
}) {
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />

      <h3>{title}</h3>

      <p className="rating">⭐ {rating}</p>

      <h2 className="price">₹{price}</h2>

      <button className="cart-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
});

export default ProductCard;
