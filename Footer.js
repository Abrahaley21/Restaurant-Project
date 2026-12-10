import React, { Component } from 'react';
import { Link } from 'react-router-dom';

export default class Footer extends Component {
  render() {
    return (
      <footer className="footer" id="contact">
        <div><div className="footer-brand">MATRIX INTERNATIONAL RESTUARANT</div><p>Authentic flavours. Fresh ingredients. A seat at our table for everyone.</p></div>
        <div><h4>Explore</h4><Link to="/menu">Our Menu</Link><Link to="/cart">Your Cart</Link><Link to="/my-orders">My Orders</Link></div>
        <div><h4>Visit us</h4><p>Restaurant address<br/>Eindhoven, Netherlands</p><p>Update this sample information before publishing.</p></div>
        <div className="copyright">© {new Date().getFullYear()} MATRIX  RESTUARANT. All rights reserved.</div>
      </footer>
    );
  }
}
