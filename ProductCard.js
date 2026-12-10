import React, { Component, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../App';

function ProductCardContent({ product }) {
  const app = useContext(CartContext);
  return (
    <article className="product-card">
      <Link to={`/product/${product._id}`} className="product-image-wrap">
        <img src={product.image} alt={product.name} />
        <span className="image-label">{product.category}</span>
      </Link>
      <div className="product-info">
        <div className="product-title-row"><h3>{product.name}</h3><strong>€{Number(product.price).toFixed(2)}</strong></div>
        <p>{product.description}</p>
        <div className="product-actions">
          <Link className="outline-button" to={`/product/${product._id}`}>View details</Link>
          <button className="small-add" onClick={() => app.addToCart(product)}>+ Add</button>
        </div>
      </div>
    </article>
  );
}

export default class ProductCard extends Component {
  render() { return <ProductCardContent product={this.props.product} />; }
}
