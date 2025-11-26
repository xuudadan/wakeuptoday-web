import { Link } from 'react-router-dom'
import './ProductCard.css'

const ProductCard = ({ product }) => {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {discount > 0 && (
          <span className="discount-badge">-{discount}%</span>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="current-price">¥{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">¥{product.originalPrice}</span>
          )}
        </div>
        <p className="product-category">{product.category}</p>
      </div>
    </Link>
  )
}

export default ProductCard

