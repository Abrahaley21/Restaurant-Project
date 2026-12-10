import React, { Component, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../App';

function RegisterForm() {
  const app = useContext(CartContext);
  const navigate = useNavigate();
  return <RegisterFormInner setUser={app.setUser} navigate={navigate}/>;
}
class RegisterFormInner extends Component {
  state = { name: '', email: '', password: '', confirmPassword: '', error: '', loading: false };
  handleChange = e => this.setState({ [e.target.name]: e.target.value });
  handleSubmit = async e => {
    e.preventDefault();
    if (this.state.password !== this.state.confirmPassword) return this.setState({ error: 'Passwords do not match.' });
    this.setState({ loading: true, error: '' });
    try {
      const res = await api.post('/auth/register', { name: this.state.name, email: this.state.email, password: this.state.password });
      localStorage.setItem('restaurantToken', res.data.token);
      this.props.setUser(res.data.user);
      this.props.navigate('/');
    } catch (err) { this.setState({ error: err.response?.data?.message || 'Registration failed.' }); }
    finally { this.setState({ loading: false }); }
  };
  render() { return <form className="auth-card" onSubmit={this.handleSubmit}><div className="section-kicker">JOIN OUR TABLE</div><h1>Create account</h1><p>Register to place and track your orders.</p>{this.state.error && <p className="error">{this.state.error}</p>}<label>Full name<input name="name" required value={this.state.name} onChange={this.handleChange}/></label><label>Email address<input name="email" type="email" required value={this.state.email} onChange={this.handleChange}/></label><label>Password (at least 8 characters)<input name="password" type="password" minLength="8" required value={this.state.password} onChange={this.handleChange}/></label><label>Confirm password<input name="confirmPassword" type="password" required value={this.state.confirmPassword} onChange={this.handleChange}/></label><button className="primary-button full-button" disabled={this.state.loading}>{this.state.loading ? 'Creating account...' : 'Register'}</button><p className="auth-switch">Already registered? <Link to="/login">Login</Link></p></form>; }
}
export default class Register extends Component { render() { return <section className="auth-page"><RegisterForm/></section>; } }
