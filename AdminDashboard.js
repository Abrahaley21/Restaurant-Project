import React, { Component, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../App';

function AdminContent() {
  const app = useContext(CartContext);
  const navigate = useNavigate();
  return <AdminPanel user={app.user} navigate={navigate}/>;
}
class AdminPanel extends Component {
  state = { orders: [], products: [], error: '', name: '', category: 'Main Courses', price: '', description: '', image: '' };
  componentDidMount() {
    if (!this.props.user || this.props.user.role !== 'admin') return;
    Promise.all([api.get('/orders'), api.get('/products')]).then(([o, p]) => this.setState({ orders: o.data, products: p.data }))
      .catch(err => this.setState({ error: err.response?.data?.message || 'Could not load dashboard.' }));
  }
  updateStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}`, { status });
      const res = await api.get('/orders');
      this.setState({ orders: res.data });
    } catch (err) { this.setState({ error: err.response?.data?.message || 'Could not update order.' }); }
  };
  addProduct = async e => {
    e.preventDefault();
    try {
      await api.post('/products', { name: this.state.name, category: this.state.category, price: Number(this.state.price), description: this.state.description, image: this.state.image });
      const res = await api.get('/products');
      this.setState({ products: res.data, name: '', price: '', description: '', image: '' });
    } catch (err) { this.setState({ error: err.response?.data?.message || 'Could not add dish.' }); }
  };
  deleteProduct = async id => {
    if (!window.confirm('Delete this dish?')) return;
    try {
      await api.delete(`/products/${id}`);
      this.setState({ products: this.state.products.filter(p => p._id !== id) });
    } catch (err) { this.setState({ error: err.response?.data?.message || 'Could not delete dish.' }); }
  };
  render() {
    if (!this.props.user) return <div className="empty-state"><h2>Administrator login required</h2><Link to="/login">Login</Link></div>;
    if (this.props.user.role !== 'admin') return <div className="empty-state"><h2>Access denied</h2><Link to="/">Return home</Link></div>;
    return <section className="page-section"><div className="page-heading"><div className="section-kicker">RESTAURANT MANAGEMENT</div><h1>Admin Dashboard</h1><p>Manage your menu and customer orders.</p></div>{this.state.error && <p className="error">{this.state.error}</p>}
      <h2>Orders ({this.state.orders.length})</h2>
      {this.state.orders.map(order => <article className="order-card" key={order._id}><div className="order-card-head"><strong>#{order._id.slice(-6).toUpperCase()} · {order.customerName}</strong><strong>€{order.total.toFixed(2)}</strong></div><p>{order.phone} · {order.address}</p><p>{order.items.map(i => `${i.name} × ${i.quantity}`).join(', ')}</p><select value={order.status} onChange={e => this.updateStatus(order._id, e.target.value)}>{['pending','confirmed','preparing','ready','completed','cancelled'].map(s => <option key={s}>{s}</option>)}</select></article>)}
      <h2 className="admin-subtitle">Add a menu item</h2>
      <form className="admin-form" onSubmit={this.addProduct}><label>Dish name<input required value={this.state.name} onChange={e => this.setState({ name: e.target.value })}/></label><label>Category<select value={this.state.category} onChange={e => this.setState({ category: e.target.value })}>{['Starters','Main Courses','Vegetarian','Desserts','Drinks'].map(x => <option key={x}>{x}</option>)}</select></label><label>Price (€)<input type="number" min="0" step="0.01" required value={this.state.price} onChange={e => this.setState({ price: e.target.value })}/></label><label>Image URL<input value={this.state.image} onChange={e => this.setState({ image: e.target.value })}/></label><label className="wide-field">Description<textarea value={this.state.description} onChange={e => this.setState({ description: e.target.value })}/></label><button className="primary-button">Add dish</button></form>
      <h2 className="admin-subtitle">Menu items ({this.state.products.length})</h2>{this.state.products.map(p => <div className="admin-product" key={p._id}><span>{p.name} · €{Number(p.price).toFixed(2)}</span><button className="remove-button" onClick={() => this.deleteProduct(p._id)}>Delete</button></div>)}
    </section>;
  }
}
export default class AdminDashboard extends Component { render() { return <AdminContent/>; } }
