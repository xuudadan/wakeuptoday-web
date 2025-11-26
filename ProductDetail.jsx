import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useCart } from '../context/CartContext'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addToCart } = useCart()

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '')
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '')
  const [quantity, setQuantity] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)

  if (!product) {
    return (
      <div className="product-detail">
        <p>产品不存在</p>
        <button onClick={() => navigate('/')}>返回首页</button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2000)
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} className="detail-image" />
        </div>

        <div className="product-info-section">
          <h1 className="detail-title">{product.name}</h1>
          
          <div className="detail-price">
            <span className="detail-current-price">¥{product.price}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="detail-original-price">¥{product.originalPrice}</span>
                <span className="detail-discount">-{discount}%</span>
              </>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          <div className="detail-options">
            <div className="option-group">
              <label className="option-label">尺码：</label>
              <div className="option-buttons">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`option-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label className="option-label">颜色：</label>
              <div className="option-buttons">
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`option-btn color-btn ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label className="option-label">数量：</label>
              <div className="quantity-control">
                <button
                  className="quantity-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="detail-actions">
            <button className="btn-add-cart" onClick={handleAddToCart}>
              加入购物车
            </button>
            <button className="btn-buy-now" onClick={() => {
              handleAddToCart()
              setTimeout(() => navigate('/cart'), 500)
            }}>
              立即购买
            </button>
          </div>

          {showSuccess && (
            <div className="success-message">
              ✓ 已添加到购物车
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

