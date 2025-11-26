import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Cart.css'

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="cart-empty">
          <h2>购物车是空的</h2>
          <p>快去挑选你喜欢的商品吧！</p>
          <Link to="/" className="btn-shopping">去购物</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>购物车</h2>
        <button className="btn-clear" onClick={clearCart}>清空购物车</button>
      </div>

      <div className="cart-items">
        {cartItems.map((item, index) => (
          <div key={`${item.id}-${item.size}-${item.color}-${index}`} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-info">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-spec">尺码: {item.size} | 颜色: {item.color}</p>
              <p className="cart-item-price">¥{item.price}</p>
            </div>
            <div className="cart-item-controls">
              <div className="quantity-control">
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                >
                  -
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <p className="cart-item-total">¥{item.price * item.quantity}</p>
              <button
                className="btn-remove"
                onClick={() => removeFromCart(item.id, item.size, item.color)}
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>总计：</span>
          <span className="total-price">¥{getCartTotal()}</span>
        </div>
        <button className="btn-checkout">结算</button>
        <Link to="/" className="btn-continue">继续购物</Link>
      </div>
    </div>
  )
}

export default Cart

