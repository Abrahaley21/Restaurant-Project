import React, { Component, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../App';

function DetailsContent({ product }) {
  const app = useContext(CartContext);
  return (
    <div className="detail-layout">
      <img className="detail-image" src={product.image} alt={product.name}/>
      <div className="detail-copy"><div className="section-kicker">{product.category}</div><h1>{product.name}</h1><div className="detail-price">€{Number(product.price).toFixed(2)}</div><p>{product.description}</p><p>Prepared fresh to order. Please contact the restaurant about allergens or dietary requirements before ordering.</p><button className="primary-button" onClick={() => app.addToCart(product)}>Add to cart</button><p><Link to="/menu">← Back to menu</Link></p></div>
    </div>
  );
}

class ProductDetailsInner extends Component {
  state = { product: null, loading: true, error: '' };
  componentDidMount() {
    api.get(`/products/${this.props.id}`).then(res => this.setState({ product: res.data, loading: false }))
      .catch(() => this.setState({ error: 'Dish not found.', loading: false }));
  }
  render() {
    if (this.state.loading) return <p className="page-section">Loading dish...</p>;
    if (this.state.error) return <p className="page-section error">{this.state.error}</p>;
    return <section className="page-section"><DetailsContent product={this.state.product}/></section>;
  }
}
export default function ProductDetails() {
  const { id } = useParams();
  return <ProductDetailsInner id={id}/>;
}
