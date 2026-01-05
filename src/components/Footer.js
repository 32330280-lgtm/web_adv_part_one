import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            padding: '20px',
            marginTop: 'auto',
            textAlign: 'center',
            color: 'var(--text-muted)'
        }}>
            <p>&copy; 2026 GourmetGo. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
