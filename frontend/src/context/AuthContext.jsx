import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Validate token or just decode user info if simple
            // For now, we'll try to fetch cart which verifies token
            axios.defaults.headers.common['x-auth-token'] = token;
            // Optionally fetch user profile logic here
            // We decoded token on login, so we might need to store user info in localStorage too 
            // OR fetch /api/auth/me if we had it. 
            // For simplicity, we restart relying on login persistence
            const storedUser = localStorage.getItem('userInfo');
            if (storedUser) setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password, currentCart) => {
        const res = await axios.post('/api/auth/login', { email, password });
        const { token, user: loggedInUser } = res.data;

        localStorage.setItem('token', token);
        localStorage.setItem('userInfo', JSON.stringify(loggedInUser));
        axios.defaults.headers.common['x-auth-token'] = token;
        setUser(loggedInUser);

        // Sync Cart: Merge local currentCart with server cart
        try {
            // First sync strategy: Overlay local cart on server (or merge)
            // For simplicity: If local cart has items, we push them to server. 
            // Realistically user expects DB cart. 
            // Let's just fetch DB cart and override local for now, OR push local cart to DB.

            if (currentCart.length > 0) {
                const formattedCart = currentCart.map(item => ({ foodId: item._id, quantity: 1 }));
                const cartRes = await axios.put('/api/cart', { cart: formattedCart });
                return cartRes.data; // Return merged cart
            } else {
                // Just fetch
                const cartRes = await axios.get('/api/cart');
                return cartRes.data;
            }
        } catch (e) {
            console.error("Cart sync failed", e);
            return []; // Fallback
        }
    };

    const register = async (name, email, password) => {
        const res = await axios.post('/api/auth/register', { name, email, password });
        const { token, user: newUser } = res.data;

        localStorage.setItem('token', token);
        localStorage.setItem('userInfo', JSON.stringify(newUser));
        axios.defaults.headers.common['x-auth-token'] = token;
        setUser(newUser);
        return []; // New user empty cart
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        delete axios.defaults.headers.common['x-auth-token'];
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
