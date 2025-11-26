import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Header.css'

const Header = () => {
  const { getCartItemsCount } = useCart()

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>时尚服饰</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">首页</Link>
          <Link to="/cart" className="nav-link cart-link">
            购物车
            {getCartItemsCount() > 0 && (
              <span className="cart-badge">{getCartItemsCount()}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header

