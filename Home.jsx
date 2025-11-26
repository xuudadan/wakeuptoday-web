import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './Home.css'

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const categories = ['全部', ...new Set(products.map(p => p.category))]

  const filteredProducts = selectedCategory === '全部'
    ? products
    : products.filter(p => p.category === selectedCategory)

  return (
    <div className="home">
      <div className="hero-section">
        <h2>发现你的时尚风格</h2>
        <p>精选优质服饰，打造完美衣橱</p>
      </div>

      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Home

