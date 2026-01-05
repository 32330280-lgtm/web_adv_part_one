import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, User, Clock } from 'lucide-react';

const Navbar = ({ cartCount }) => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <span style={{ color: 'white' }}>Gourmet</span>
                    <span className="text-primary">Go</span>
                </Link>

                <ul className="nav-links">
                    <li>
                        <Link to="/" className={`nav-link ${isActive('/')}`}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Menu size={18} /> Menu
                            </div>
                        </Link>
                    </li>
                    <li>
                        <Link to="/orders" className={`nav-link ${isActive('/orders')}`}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Clock size={18} /> Orders
                            </div>
                        </Link>
                    </li>
                    <li>
                        <Link to="/history" className={`nav-link ${isActive('/history')}`}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <User size={18} /> History
                            </div>
                        </Link>
                    </li>
                </ul>

                <Link to="/cart" className="cart-icon" style={{ color: 'white' }}>
                    <ShoppingBag size={24} />
                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
