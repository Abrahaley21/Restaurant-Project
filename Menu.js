import React, { Component } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default class Menu extends Component {
  state = { products: [], category: 'All', loading: true, error: '' };
  componentDidMount() { this.loadProducts(); }
  loadProducts = () => {
    api.get('/products').then(res => this.setState({ products: res.data, loading: false }))
      .catch(() => this.setState({ error: 'Could not load menu. Check that the backend is running.', loading: false }));
  };
  render() {
    const categories = ['All', ...new Set(this.state.products.map(p => p.category))];
    const filtered = this.state.category === 'All' ? this.state.products : this.state.products.filter(p => p.category === this.state.category);
    return (
      <section className="page-section">
        <div className="page-heading"><div className="section-kicker">MADE WITH CARE</div><h1>Our Menu</h1><p>Explore dishes prepared fresh and inspired by East African flavours.</p></div>
        <div className="category-list">{categories.map(c => <button key={c} className={this.state.category === c ? 'category active' : 'category'} onClick={() => this.setState({ category: c })}>{c}</button>)}</div>
        {this.state.loading && <p>Loading menu...</p>}
        {this.state.error && <p className="error">{this.state.error}</p>}
        {!this.state.loading && <div className="product-grid">{filtered.map(p => <ProductCard key={p._id} product={p} />)}</div>}
      </section>
    );
  }
}
