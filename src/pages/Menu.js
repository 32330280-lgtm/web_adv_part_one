import React, { useState } from 'react';
import { menuItems, categories } from '../data/mockData';
import { Plus, Star } from 'lucide-react';

const Menu = ({ addToCart }) => {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredItems = activeCategory === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        <div className="container fade-in" style={{ paddingBottom: '40px' }}>
            <header style={{
                textAlign: 'center',
                padding: '60px 0 40px',
                background: 'linear-gradient(180deg, rgba(18,18,18,0) 0%, rgba(30,30,30,0.5) 100%)',
                borderRadius: '0 0 24px 24px',
                marginBottom: '40px'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>
                    Taste the <span className="text-primary">Extraordinary</span>
                </h1>
                <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    Handcrafted dishes made with premium ingredients, delivered fresh to your table.
                </p>
            </header>

            {/* Category Filter */}
            <div style={{
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                marginBottom: '40px',
                flexWrap: 'wrap'
            }}>
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={activeCategory === cat.id ? 'btn btn-primary' : 'btn btn-secondary'}
                        style={{ borderRadius: '30px' }}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Menu Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '30px'
            }}>
                {filteredItems.map(item => (
                    <div key={item.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            />
                            <div style={{
                                position: 'absolute',
                                top: '12px',
                                right: '12px',
                                background: 'rgba(0,0,0,0.7)',
                                backdropFilter: 'blur(4px)',
                                padding: '4px 8px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px'
                            }}>
                                <Star size={14} color="#FFD700" fill="#FFD700" />
                                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.rating}</span>
                            </div>
                        </div>

                        <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                                <h3 style={{ fontSize: '1.25rem' }}>{item.name}</h3>
                                <span className="text-primary" style={{ fontWeight: '800', fontSize: '1.1rem' }}>
                                    ${item.price.toFixed(2)}
                                </span>
                            </div>

                            <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '24px', flex: 1 }}>
                                {item.description}
                            </p>

                            <button
                                className="btn btn-primary"
                                style={{ width: '100%', justifyContent: 'center' }}
                                onClick={() => addToCart(item)}
                            >
                                <Plus size={18} /> Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;
