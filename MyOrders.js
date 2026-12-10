import React, { Component, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../App';

function OrdersContent() {
  const app = useContext(CartContext);
  const location = useLocation();
  return <OrdersList user={app.user} success={location.state?.success}/>;
}
class OrdersList extends Component {
  state = { orders: [], error: '', loading: true };
  componentDidMount() {
    if (!this.props.user) return this.setState({ loading: false, error: 'Please log in to view your orders.' });
    api.get('/orders/mine').then(res => this.setState({ orders: res.data, loading: false }))
      .catch(err => this.setState({ error: err.response?.data?.message || 'Could not load orders.', loading: false }));
  }
  render() {
    return <section className="page-section"><div className="page-heading"><div className="section-kicker">YOUR ACCOUNT</div><h1>My Orders</h1></div>{this.props.success && <p className="success">Your order has been placed successfully.</p>}{this.state.loading && <p>Loading orders...</p>}{this.state.error && <div className="empty-state"><p>{this.state.error}</p><Link to="/login">Login</Link></div>}{this.state.orders.map(order => <article className="order-card" key={order._id}><div className="order-card-head"><strong>Order #{order._id.slice(-6).toUpperCase()}</strong><span className="status">{order.status}</span></div><p>{new Date(order.createdAt).toLocaleString()}</p>{order.items.map((item, i) => <div className="summary-line" key={i}><span>{item.name} × {item.quantity}</span><span>€{(item.price * item.quantity).toFixed(2)}</span></div>)}<div className="summary-total"><span>Total</span><strong>€{order.total.toFixed(2)}</strong></div></article>)}</section>;
  }
}
export default class MyOrders extends Component { render() { return <OrdersContent/>; } }
