import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <header className="site-header">
      <nav className="navbar container">
        <NavLink className="brand" to="/">ShopEase<span>.</span></NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{cartCount}</span></NavLink>
        </div>
      </nav>
    </header>
  );
}
