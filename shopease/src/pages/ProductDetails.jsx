import React from 'react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error('Product could not be found.');
        setProduct(await response.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) return <main className="container page-space"><p className="status-message">Loading product...</p></main>;
  if (error || !product) return <main className="container page-space"><p className="error-message">{error || 'Product not found.'}</p><Link to="/" className="text-link">Back to store</Link></main>;

  const { title, description, price, rating, category, images } = product;
  return <main className="container page-space">
    <Link to="/" className="text-link">← Back to products</Link>
    <section className="detail-layout">
      <div className="detail-image"><img src={images?.[0] || product.thumbnail} alt={title} /></div>
      <div className="detail-copy"><p className="category-label">{category}</p><h1>{title}</h1><p className="rating">★ {rating} / 5</p><p className="detail-description">{description}</p><p className="detail-price">${price.toFixed(2)}</p><button className="button" onClick={() => addToCart(product)}>Add to cart</button></div>
    </section>
  </main>;
}
