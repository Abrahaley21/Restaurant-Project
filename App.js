import React, { Component } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import AdminDashboard from './pages/AdminDashboard';

export const CartContext = React.createContext();

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cart: JSON.parse(localStorage.getItem('restaurantCart') || '[]'),
      user: JSON.parse(localStorage.getItem('restaurantUser') || 'null')
    };
  }

  saveCart = (cart) => {
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    this.setState({ cart });
  };

  addToCart = (product, quantity = 1) => {
    const cart = [...this.state.cart];
    const found = cart.find(item => item._id === product._id);
    if (found) found.quantity += quantity;
    else cart.push({ ...product, quantity });
    this.saveCart(cart);
  };

  updateQuantity = (id, quantity) => {
    const cart = this.state.cart
      .map(item => item._id === id ? { ...item, quantity: Math.max(1, Number(quantity) || 1) } : item);
    this.saveCart(cart);
  };

  removeFromCart = (id) => this.saveCart(this.state.cart.filter(item => item._id !== id));

  clearCart = () => this.saveCart([]);

  setUser = (user) => {
    localStorage.setItem('restaurantUser', JSON.stringify(user));
    this.setState({ user });
  };

  logout = () => {
    localStorage.removeItem('restaurantToken');
    localStorage.removeItem('restaurantUser');
    this.setState({ user: null });
  };

  render() {
    const value = {
      ...this.state,
      addToCart: this.addToCart,
      updateQuantity: this.updateQuantity,
      removeFromCart: this.removeFromCart,
      clearCart: this.clearCart,
      setUser: this.setUser,
      logout: this.logout
    };

    return (
      <CartContext.Provider value={value}>
        <div className="app-shell">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartContext.Provider>
    );
  }
}

export default App;
