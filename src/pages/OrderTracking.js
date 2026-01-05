import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Clock, ChefHat, Truck, Home } from 'lucide-react';

const OrderTracking = () => {
    const { id } = useParams();
    const [step, setStep] = useState(1);

    // Simulate order progress
    useEffect(() => {
        const timer = setInterval(() => {
            setStep(prev => (prev < 4 ? prev + 1 : prev));
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const steps = [
        { title: 'Order Confirmed', icon: Check, date: '10:30 AM' },
        { title: 'Preparing', icon: ChefHat, date: '10:35 AM' },
        { title: 'Out for Delivery', icon: Truck, date: '10:55 AM' },
        { title: 'Delivered', icon: Home, date: '11:15 AM' }
    ];

    return (
        <div className="container fade-in" style={{ padding: '60px 20px', maxWidth: '800px', textAlign: 'center' }}>
            <div style={{ marginBottom: '40px' }}>
                <h1 style={{ marginBottom: '16px' }}>Order Tracking</h1>
                <p className="text-muted" style={{ fontSize: '1.2rem' }}>Order ID: <span className="text-primary">#{id || 'ORD-8821'}</span></p>
            </div>

            <div className="card" style={{ padding: '40px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    position: 'relative',
                    marginBottom: '40px'
                }}>
                    {/* Progress Line */}
                    <div style={{
                        position: 'absolute',
                        top: '24px',
                        left: '0',
                        width: '100%',
                        height: '4px',
                        background: 'var(--border)',
                        zIndex: 0
                    }}>
                        <div style={{
                            width: `${((step - 1) / (steps.length - 1)) * 100}%`,
                            height: '100%',
                            background: 'var(--primary)',
                            transition: 'width 0.5s ease'
                        }} />
                    </div>

                    {steps.map((s, index) => {
                        const Icon = s.icon;
                        const isActive = index + 1 <= step;
                        const isCompleted = index + 1 < step;

                        return (
                            <div key={index} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: isActive ? 'var(--primary)' : 'var(--surface)',
                                    border: `2px solid ${isActive ? 'var(--primary)' : 'var(--border)'}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s'
                                }}>
                                    <Icon size={24} color={isActive ? 'white' : 'var(--text-muted)'} />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ fontWeight: '600', color: isActive ? 'var(--text)' : 'var(--text-muted)' }}>{s.title}</p>
                                    {isActive && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.date}</p>}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ background: 'var(--background)', padding: '24px', borderRadius: 'var(--radius)' }}>
                    <h3 style={{ marginBottom: '16px' }}>Estimated Delivery</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>25 - 35 min</p>
                </div>
            </div>

            <div style={{ marginTop: '40px' }}>
                <Link to="/" className="btn btn-secondary">Back to Menu</Link>
            </div>
        </div>
    );
};

export default OrderTracking;
