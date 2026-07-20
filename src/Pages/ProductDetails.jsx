import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
      });
  }, [id]); //When the page first opens, fetch the product.
  //If the id changes (for example, from /product/3 to /product/7), fetch the new product automatically

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} width="250" />

      <h1>{product.title}</h1>

      <h2>₹{product.price}</h2>

      <p>{product.category}</p>

      <p>⭐ {product.rating.rate}</p>

      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetails;
