import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <div className="buttons">
        <Link to={`/product/${product.id}`}>Ver detalle</Link>
        <button onClick={() => addToCart(product)}>Agregar</button>
      </div>
    </div>
  );
};

export default ProductCard;
