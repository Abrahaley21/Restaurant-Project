import React, { Component, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../App';

function LoginForm() {
  const app = useContext(CartContext);
  const navigate = useNavigate();
  return <LoginFormInner setUser={app.setUser} navigate={navigate}/>;
}
class LoginFormInner extends Component {
  state = { email: '', password: '', error: '', loading: false };
  handleChange = e => this.setState({ [e.target.name]: e.target.value });
  handleSubmit = async e => {
    e.preventDefault(); this.setState({ loading: true, error: '' });
    try {
      const res = await api.post('/auth/login', this.state);
      localStorage.setItem('restaurantToken', res.data.token);
      this.props.setUser(res.data.user);
      this.props.navigate(res.data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) { this.setState({ error: err.response?.data?.message || 'Login failed.' }); }
    finally { this.setState({ loading: false }); }
  };
  render() { return <form className="auth-card" onSubmit={this.handleSubmit}><div className="section-kicker">WELCOME BACK</div><h1>Login</h1><p>Sign in to continue to your account.</p>{this.state.error && <p className="error">{this.state.error}</p>}<label>Email address<input name="email" type="email" required value={this.state.email} onChange={this.handleChange}/></label><label>Password<input name="password" type="password" required value={this.state.password} onChange={this.handleChange}/></label><button className="primary-button full-button" disabled={this.state.loading}>{this.state.loading ? 'Signing in...' : 'Login'}</button><p className="auth-switch">Don't have an account? <Link to="/register">Register</Link></p></form>; }
}
export default class Login extends Component { render() { return <section className="auth-page"><LoginForm/></section>; } }
