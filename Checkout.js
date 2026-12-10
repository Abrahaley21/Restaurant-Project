import React, { Component, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../App';

function CheckoutContent() {
  const app = useContext(CartContext);
  const navigate = useNavigate();
  return <CheckoutForm app={app} navigate={navigate}/>;
}
class CheckoutForm extends Component {
  state = { customerName: this.props.app.user?.name || '', phone: '', address: '', notes: '', error: '', loading: false };
  handleChange = e => this.setState({ [e.target.name]: e.target.value });
  submit = async e => {
    e.preventDefault();
    if (!this.props.app.user) return this.props.navigate('/login');
    this.setState({ loading: true, error: '' });
    try {
      await api.post('/orders', {
        ...this.state,
        items: this.props.app.cart.map(item => ({ productId: item._id, quantity: item.quantity }))
      });
      this.props.app.clearCart();
      this.props.navigate('/my-orders', { state: { success: true } });
    } catch (err) { this.setState({ error: err.response?.data?.message || 'Could not place order.' }); }
    finally { this.setState({ loading: false }); }
  };
  render() {
    const app = this.props.app;
    if (!app.cart.length) return <div className="empty-state"><h2>Your cart is empty</h2><Link to="/menu">Browse menu</Link></div>;
    if (!app.user) return <div className="empty-state"><h2>Please log in to checkout</h2><Link className="primary-button" to="/login">Login</Link></div>;
    const total = app.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return <div className="checkout-layout"><form className="checkout-form" onSubmit={this.submit}><h2>Delivery details</h2>{this.state.error && <p className="error">{this.state.error}</p>}<label>Full name<input name="customerName" required value={this.state.customerName} onChange={this.handleChange}/></label><label>Phone number<input name="phone" required value={this.state.phone} onChange={this.handleChange}/></label><label>Delivery address<input name="address" required value={this.state.address} onChange={this.handleChange}/></label><label>Order notes (optional)<textarea name="notes" value={this.state.notes} onChange={this.handleChange}/></label><p className="notice">Payment is not connected in this demo. Your order will be saved with payment status pending.</p><button className="primary-button" disabled={this.state.loading}>{this.state.loading ? 'Placing order...' : 'Place order'}</button></form><aside className="order-summary"><h2>Your order</h2>{app.cart.map(item => <div className="summary-line" key={item._id}><span>{item.name} × {item.quantity}</span><strong>€{(item.price * item.quantity).toFixed(2)}</strong></div>)}<div className="summary-total"><span>Total</span><strong>€{total.toFixed(2)}</strong></div></aside></div>;
  }
}
export default class Checkout extends Component { render() { return <section className="page-section"><div className="page-heading"><div className="section-kicker">ALMOST THERE</div><h1>Checkout</h1></div><CheckoutContent/></section>; } }
