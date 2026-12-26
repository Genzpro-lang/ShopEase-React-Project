import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError('');
        const [productResponse, categoryResponse] = await Promise.all([
          fetch('https://dummyjson.com/products?limit=30'),
          fetch('https://dummyjson.com/products/category-list')
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('Unable to load store data. Please try again.');
        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();
        setProducts(productData.products);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message || 'Something went wrong while loading products.');
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => products
    .filter((product) => product.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((product) => selectedCategory === 'all' || product.category === selectedCategory),
  [products, searchTerm, selectedCategory]);

  return (
    <main>
      <section className="hero"><div className="container hero-content">
        <p className="eyebrow">YOUR EVERYDAY ONLINE STORE</p>
        <h1>Find something<br /><span>you’ll love.</span></h1>
        <p>Explore a hand-picked range of products and enjoy a simple shopping experience.</p>
        <a className="button hero-button" href="#products">Explore products</a>
      </div></section>
      <section className="container products-section" id="products">
        <div className="section-heading"><div><p className="eyebrow">OUR COLLECTION</p><h2>Popular products</h2></div><p className="muted">Discover your next favourite</p></div>
        <form className="filters" onSubmit={(event) => event.preventDefault()}>
          <label className="search-box"><span>⌕</span><input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search products..." aria-label="Search products" /></label>
          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((category) => <option key={category} value={category}>{category.replaceAll('-', ' ')}</option>)}
          </select>
        </form>
        {loading && <p className="status-message">Loading products...</p>}
        {error && <div className="error-message" role="alert">{error} <button className="text-button" onClick={() => window.location.reload()}>Reload</button></div>}
        {!loading && !error && filteredProducts.length === 0 && <p className="status-message">No products match your search.</p>}
        {!loading && !error && <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
      </section>
    </main>
  );
}
