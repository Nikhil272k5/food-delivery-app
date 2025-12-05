import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ cartCount, user, logout }) => {
    const navigate = useNavigate();

    return (
        <nav style={styles.nav}>
            <div className="container" style={styles.container}>
                <a href="/" style={styles.logo}>
                    Craver<span style={{ color: 'var(--primary)' }}>.</span>
                </a>
                <div style={styles.links}>
                    <Link to="/" style={styles.link}>Menu</Link>

                    {user ? (
                        <div style={styles.userSection}>
                            <span style={styles.userName}>Hi, {user.name}</span>
                            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
                        </div>
                    ) : (
                        <button onClick={() => navigate('/login')} style={styles.authBtn}>Login</button>
                    )}

                    <button style={styles.cartBtn}>
                        <span style={styles.cartIcon}>🛒</span>
                        <span style={styles.badge}>{cartCount}</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--glass)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
    },
    logo: {
        fontSize: '1.8rem',
        fontWeight: '700',
        letterSpacing: '-1px'
    },
    links: {
        display: 'flex',
        gap: '2rem',
        alignItems: 'center'
    },
    link: {
        fontWeight: '600',
        color: 'var(--text-secondary)',
        transition: 'color 0.3s'
    },
    userSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
    },
    userName: {
        color: 'var(--text-main)',
        fontWeight: '600'
    },
    authBtn: {
        background: 'transparent',
        color: 'var(--primary)',
        border: '1px solid var(--primary)',
        padding: '8px 20px',
        borderRadius: '50px',
        fontWeight: '600'
    },
    logoutBtn: {
        background: 'rgba(255, 255, 255, 0.1)',
        color: 'white',
        padding: '6px 12px',
        borderRadius: '8px',
        fontSize: '0.8rem'
    },
    cartBtn: {
        background: 'var(--bg-card)',
        padding: '10px 15px',
        borderRadius: '50px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        border: '1px solid rgba(255,255,255,0.1)'
    },
    cartIcon: {
        fontSize: '1.2rem'
    },
    badge: {
        background: 'var(--primary)',
        color: 'white',
        fontSize: '0.8rem',
        fontWeight: 'bold',
        padding: '2px 8px',
        borderRadius: '10px'
    }
};

export default Navbar;
