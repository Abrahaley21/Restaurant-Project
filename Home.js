import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default class Home extends Component {
  state = { featured: [], loading: true };
  componentDidMount() {
    api.get('/products').then(res => this.setState({ featured: res.data.slice(0, 3), loading: false }))
      .catch(() => this.setState({ loading: false }));
  }
  render() {
    return (
      <>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">A TASTE OF EAST AFRICA</span>
            <h1>Good food.<br/><em>Good company.</em></h1>
            <p>Discover vibrant spices, traditional recipes and the warmth of sharing a meal.</p>
            <div className="hero-buttons"><Link className="primary-button" to="/menu">Explore our menu</Link><a className="hero-secondary" href="#story">Discover our story ↓</a></div>
          </div>
          <div className="hero-image"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1400" alt="A table filled with colourful food" /></div>
          <div className="hero-note">MADE FRESH · SERVED WITH LOVE</div>
        </section>
        <section className="intro-section" id="story">
          <div className="section-kicker">WELCOME TO MATRIX RESTUARANT</div>
          <h2>More than a meal.<br/><em>A shared experience.</em></h2>
          <p>We bring people together through generous plates, fragrant spices and recipes inspired by East African food traditions. Pull up a chair and make yourself at home.</p>
          <Link className="dark-button" to="/menu">Discover the menu</Link>
        </section>
        <section className="featured-section">
          <div className="section-heading"><div><div className="section-kicker">FROM OUR KITCHEN</div><h2>Guest favourites</h2></div><Link to="/menu">View full menu →</Link></div>
          {this.state.loading ? <p>Loading menu...</p> : <div className="product-grid">{this.state.featured.map(item => <ProductCard key={item._id} product={item} />)}</div>}
        </section>
        <section className="callout"><div><div className="section-kicker">YOUR TABLE IS WAITING</div><h2>Come hungry.<br/><em>Leave happy.</em></h2><Link className="primary-button" to="/menu">Order something delicious</Link></div></section>
      </>
    );
  }
}


