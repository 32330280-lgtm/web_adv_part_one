import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = ({ cart, removeFromCart, updateQuantity }) => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    if (cart.length === 0) {
        return (
            <div className="container fade-in" style={{
                textAlign: 'center',
                padding: '100px 20px',
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{
                    background: 'var(--surface)',
                    padding: '40px',
                    borderRadius: '50%',
                    marginBottom: '24px'
                }}>
                    <ShoppingBag size={64} color="var(--text-muted)" />
                </div>
                <h2 style={{ marginBottom: '16px' }}>Your cart is empty</h2>
                <p className="text-muted" style={{ marginBottom: '32px' }}>Looks like you haven't added anything yet.</p>
                <Link to="/" className="btn btn-primary">
                    Start Ordering
                </Link>
            </div>
        );
    }

    return (
        <div className="container fade-in" style={{ padding: '60px 20px' }}>
            <h1 style={{ marginBottom: '40px' }}>Your Order</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {cart.map(item => (
                        <div key={item.cartId} className="card" style={{
                            display: 'flex',
                            gap: '20px',
                            alignItems: 'center',
                            padding: '16px'
                        }}>
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: '100px', height: '100px', borderRadius: '8px', objectFit: 'cover' }}
                            />

                            <div style={{ flex: 1 }}>
                                <h3 style={{ marginBottom: '4px' }}>{item.name}</h3>
                                <p className="text-primary" style={{ fontWeight: 'bold' }}>${item.price.toFixed(2)}</p>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <button
                                    className="btn btn-secondary"
                                    style={{ padding: '6px 12px' }}
                                    onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                >
                                    -
                                </button>
                                <span style={{ fontWeight: '600', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                <button
                                    className="btn btn-secondary"
                                    style={{ padding: '6px 12px' }}
                                    onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={() => removeFromCart(item.cartId)}
                                style={{
                                    background: 'none',
                                    color: 'var(--text-muted)',
                                    padding: '8px'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.color = '#e74c3c'}
                                onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="card" style={{ height: 'fit-content' }}>
                    <h2 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Order Summary</h2>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span className="text-muted">Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span className="text-muted">Tax (10%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>

                    <div style={{
                        height: '1px',
                        background: 'var(--border)',
                        margin: '20px 0'
                    }} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px', fontSize: '1.25rem', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span className="text-primary">${total.toFixed(2)}</span>
                    </div>

                    <Link to="/checkout" className="btn btn-primary" style={{ width: '100%' }}>
                        Proceed to Checkout <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
