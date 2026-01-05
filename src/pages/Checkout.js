import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, User, CheckCircle } from 'lucide-react';

const Checkout = ({ cart, clearCart }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal * 1.1; // adding tax

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            clearCart();
            const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
            navigate(`/tracking/${orderId}`);
        }, 2000);
    };

    return (
        <div className="container fade-in" style={{ padding: '60px 20px', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '40px', textAlign: 'center' }}>Secure Checkout</h1>

            <form onSubmit={handleSubmit} className="card">
                <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '1.25rem' }}>
                        <User className="text-primary" size={24} /> Contact Information
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <input type="text" placeholder="First Name" required style={inputStyle} />
                        <input type="text" placeholder="Last Name" required style={inputStyle} />
                        <input type="email" placeholder="Email Address" required style={{ ...inputStyle, gridColumn: '1 / -1' }} />
                        <input type="tel" placeholder="Phone Number" required style={{ ...inputStyle, gridColumn: '1 / -1' }} />
                    </div>
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '1.25rem' }}>
                        <MapPin className="text-primary" size={24} /> Delivery Address
                    </h2>
                    <div style={{ display: 'grid', gap: '20px' }}>
                        <input type="text" placeholder="Street Address" required style={inputStyle} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <input type="text" placeholder="City" required style={inputStyle} />
                            <input type="text" placeholder="Zip Code" required style={inputStyle} />
                        </div>
                    </div>
                </div>

                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '1.25rem' }}>
                        <CreditCard className="text-primary" size={24} /> Payment
                    </h2>
                    <div style={{ padding: '20px', border: '1px solid var(--primary)', borderRadius: 'var(--radius)', background: 'rgba(255, 107, 0, 0.05)' }}>
                        <p style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem' }}>
                            <span>Total Amount</span>
                            <span>${total.toFixed(2)}</span>
                        </p>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                    style={{ width: '100%', fontSize: '1.1rem', padding: '16px' }}
                >
                    {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                </button>
            </form>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    background: 'var(--background)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    color: 'var(--text)',
    outline: 'none',
    fontSize: '1rem'
};

export default Checkout;
