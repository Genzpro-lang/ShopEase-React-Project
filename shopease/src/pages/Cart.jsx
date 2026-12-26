import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  return <main className="container page-space">
    <p className="eyebrow">YOUR SELECTION</p><h1 className="page-title">Shopping cart</h1>
    {cartItems.length === 0 ? <div className="empty-cart"><div className="empty-icon">♡</div><h2>Your cart is empty</h2><p className="muted">Looks like you haven't added anything yet.</p><Link to="/" className="button">Start shopping</Link></div> :
      <div className="cart-layout"><div className="cart-list">{cartItems.map((item) => <article className="cart-item" key={item.id}>
        <img src={item.thumbnail} alt={item.title} /><div className="cart-item-info"><h3>{item.title}</h3><p>${item.price.toFixed(2)} each</p><div className="quantity-control"><button aria-label={`Decrease ${item.title} quantity`} onClick={() => updateQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button aria-label={`Increase ${item.title} quantity`} onClick={() => updateQuantity(item.id, 1)}>+</button></div></div>
        <div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
      </article>)}</div>
      <aside className="order-summary"><h2>Order summary</h2><div className="summary-line"><span>Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span><span>${cartTotal.toFixed(2)}</span></div><div className="summary-line"><span>Delivery</span><span>Free</span></div><div className="summary-total"><span>Total</span><strong>${cartTotal.toFixed(2)}</strong></div><button className="button checkout-button" onClick={() => window.alert('Thank you! This is a demo checkout.')}>Proceed to checkout</button><p className="summary-note">Demo application — no real payment is collected.</p></aside></div>}
  </main>;
}
