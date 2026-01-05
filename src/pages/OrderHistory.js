import React from 'react';
import { orders } from '../data/mockData';
import { Package, ChevronRight, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderHistory = () => {
    return (
        <div className="container fade-in" style={{ padding: '60px 20px', maxWidth: '1000px' }}>
            <h1 style={{ marginBottom: '40px' }}>Order History</h1>

            <div style={{ display: 'grid', gap: '24px' }}>
                {orders.map(order => (
                    <div key={order.id} className="card" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '20px'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'var(--background)',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Package size={30} className="text-primary" />
                            </div>

                            <div>
                                <h3 style={{ marginBottom: '4px' }}>{order.id}</h3>
                                <p className="text-muted" style={{ fontSize: '0.9rem' }}>{order.date} • {order.items.length} items</p>
                                <p className="text-muted" style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                                    {order.items.join(', ')}
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${order.total.toFixed(2)}</p>
                                <span className={`badge ${order.status === 'Delivered' ? 'text-accent' : 'text-primary'}`}
                                    style={{ background: 'rgba(255,255,255,0.05)', marginTop: '4px', display: 'inline-block' }}>
                                    {order.status}
                                </span>
                            </div>

                            <Link to={`/tracking/${order.id}`} className="btn btn-secondary" style={{ padding: '10px' }}>
                                <ChevronRight size={20} />
                            </Link>
                        </div>
                    </div>
                ))}

                {/* Mock for more content */}
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <button className="btn btn-secondary">
                        <RefreshCcw size={16} /> Load More
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderHistory;
