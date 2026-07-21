import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-logo">Wick &amp; Bloom</div>
      <nav className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Home
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => (isActive ? 'active' : '')}>
          Shop
        </NavLink>
        <NavLink to="/build" className={({ isActive }) => (isActive ? 'active' : '')}>
          Build
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>
          Cart{totalItems > 0 ? ` (${totalItems})` : ''}
        </NavLink>
      </nav>
    </header>
  );
}