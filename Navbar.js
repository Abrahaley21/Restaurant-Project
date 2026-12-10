import React, { Component, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../App';

function NavbarContent() {
  const app = useContext(CartContext);
  const navigate = useNavigate();
  const count = app.cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">M</span><span>MATRIX <small> RESTUARANT</small></span></Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <a href="/#story">Our Story</a>
        <a href="/#contact">Contact</a>
      </nav>
      <div className="nav-actions">
        <Link className="cart-link" to="/cart">Cart <span>{count}</span></Link>
        {app.user ? (
          <>
            {app.user.role === 'admin' && <Link to="/admin">Admin</Link>}
            <button className="text-button" onClick={() => { app.logout(); navigate('/'); }}>Logout</button>
          </>
        ) : <Link className="login-link" to="/login">Login</Link>}
      </div>
    </header>
  );
}

export default class Navbar extends Component {
  render() { return <NavbarContent />; }
}
