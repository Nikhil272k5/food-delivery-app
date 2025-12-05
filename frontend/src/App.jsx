import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import FoodCard from './components/FoodCard';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, logout } = useAuth(); // Consume auth

  useEffect(() => {
    fetchFoods();
  }, []);

  // Sync cart when user logs in (handled in AuthContext, but we might need to fetch if user is already logged in on refresh)
  useEffect(() => {
    if (user) {
      // Fetch user's cart
      axios.get('/api/cart').then(res => {
        // Transform back to simple array or keep as is.
        // Backend sends [{foodId: Ref, quantity: 1}]
        if (res.data) {
          const formatted = res.data.map(item => ({ ...item.foodId }));
          setCart(formatted);
        }
      });
    } else {
      // If logged out, maybe clear cart or keep local? 
      // Requirement: "cart should be actively shown after even log out and logginagain" -> implies persistence.
      // If user logs out, we usually clear sensitive data. Let's clear cart for better multi-user simulation.
      setCart([]);
    }
  }, [user]);

  const fetchFoods = async () => {
    try {
      const { data } = await axios.get('/api/foods');
      if (data.length === 0) {
        // Try seeding if empty
        await axios.get('/api/foods/seed');
        const retry = await axios.get('/api/foods');
        setFoods(retry.data);
      } else {
        setFoods(data);
      }
    } catch (error) {
      console.error('Error fetching foods:', error);
      setError('Failed to connect to backend or database.');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (food) => {
    const newCart = [...cart, food];
    setCart(newCart);
    alert(`${food.name} added to cart!`);

    if (user) {
      // Persist to server
      const formattedCart = newCart.map(item => ({ foodId: item._id, quantity: 1 }));
      try {
        await axios.put('/api/cart', { cart: formattedCart });
      } catch (e) {
        console.error("Failed to save cart", e);
      }
    }
  };

  return (
    <div>
      <Navbar cartCount={cart.length} user={user} logout={logout} />

      <main className="container" style={{ paddingBottom: '80px' }}>
        <Routes>
          <Route path="/" element={
            <>
              <header style={{ margin: '60px 0 40px', textAlign: 'center' }}>
                <h1 className="title">Discover Best Food</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                  Freshness delivering to your doorstep from the finest kitchens.
                </p>
              </header>

              {loading ? (
                <div style={{ textAlign: 'center', marginTop: '50px' }}>
                  <div style={{ color: 'var(--primary)' }}>Loading deliciousness...</div>
                </div>
              ) : error ? (
                <div style={{ textAlign: 'center', marginTop: '50px', color: '#ff4444' }}>
                  <h3>{error}</h3>
                  <p>Check console for details.</p>
                </div>
              ) : (
                <div style={
                  {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '30px'
                  }
                }>
                  {foods.map(food => (
                    <FoodCard key={food._id} food={food} onAdd={addToCart} />
                  ))}
                </div>
              )}
            </>
          } />
          <Route path="/login" element={<Login cart={cart} setCart={setCart} />} />
          <Route path="/register" element={<Register setCart={setCart} />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
