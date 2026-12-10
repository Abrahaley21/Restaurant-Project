import React, { Component, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../App';

function CartContent() {
  const app = useContext(CartContext);
  const total = app.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!app.cart.length) return <div className="empty-state"><h1>Your cart is waiting</h1><p>It looks like you haven't added anything yet.</p><Link className="primary-button" to="/menu">Browse the menu</Link></div>;
  return (
    <div className="cart-layout">
      <div className="cart-items">{app.cart.map(item => <div className="cart-row" key={item._id}><img src={item.image} alt={item.name}/><div className="cart-item-name"><h3>{item.name}</h3><span>€{Number(item.price).toFixed(2)} each</span></div><input aria-label={`Quantity for ${item.name}`} type="number" min="1" max="20" value={item.quantity} onChange={e => app.updateQuantity(item._id, e.target.value)}/><strong>€{(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => app.removeFromCart(item._id)}>Remove</button></div>)}</div>
      <aside className="order-summary"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>€{total.toFixed(2)}</strong></div><div className="summary-line"><span>Delivery</span><span>Confirmed at checkout</span></div><div className="summary-total"><span>Total</span><strong>€{total.toFixed(2)}</strong></div><Link className="primary-button full-button" to="/checkout">Continue to checkout</Link><Link className="continue-link" to="/menu">Continue shopping</Link></aside>
    </div>
  );
}
export default class Cart extends Component {
  render() { return <section className="page-section"><div className="page-heading"><div className="section-kicker">YOUR SELECTION</div><h1>Shopping Cart</h1></div><CartContent/></section>; }
}
