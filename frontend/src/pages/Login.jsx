import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = ({ cart, setCart }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const serverCart = await login(email, password, cart);

            // Transform serverCart (has foodId populated objects) into frontend structure
            // Backend returns: [{ foodId: { ...foodData }, quantity: 1 }]
            // Frontend expects: [ { ...foodData, _id: ... }, ... ]

            if (serverCart) {
                const formattedCart = serverCart.map(item => ({
                    ...item.foodId,
                    // Ensure we handle if food was deleted from DB but in cart
                })).filter(item => item && item.name);
                setCart(formattedCart);
            }

            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Welcome Back</h2>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <button type="submit" className="btn-primary" style={styles.btn}>Login</button>
                    <p style={styles.switch}>
                        Don't have an account? <span onClick={() => navigate('/register')} style={styles.link}>Register</span>
                    </p>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: 'calc(100vh - 80px)', // Minus navbar
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        background: 'var(--bg-card)',
        padding: '40px',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '400px',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: 'var(--shadow)'
    },
    title: {
        textAlign: 'center',
        marginBottom: '30px',
        fontSize: '2rem',
        color: 'var(--text-main)'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    },
    input: {
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        padding: '12px 20px',
        borderRadius: '12px',
        color: 'white',
        fontSize: '1rem',
        outline: 'none'
    },
    btn: {
        marginTop: '10px'
    },
    error: {
        color: '#ff4444',
        textAlign: 'center',
        background: 'rgba(255, 68, 68, 0.1)',
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '20px'
    },
    switch: {
        textAlign: 'center',
        marginTop: '20px',
        color: 'var(--text-secondary)'
    },
    link: {
        color: 'var(--primary)',
        cursor: 'pointer',
        fontWeight: 'bold'
    }
};

export default Login;
