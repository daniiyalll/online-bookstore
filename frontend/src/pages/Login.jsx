
import React, { useState } from 'react';

function Login({ onLogin }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage('');
        setLoading(true);

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Login failed');
                return;
            }

            if (data.success) {
                onLogin(data.user);
            }

        } catch (error) {
            setMessage('Unable to connect to server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-welcome">
                <div className="brand-logo">📚 BookNest</div>

                <div className="welcome-content">
                    <span className="welcome-tag">
                        YOUR WORLD OF BOOKS
                    </span>

                    <h1>
                        Discover Stories,
                        <br />
                        Explore Knowledge.
                    </h1>

                    <p>
                        Every book opens a new door.
                        Find your next favorite read
                        at our online bookstore.
                    </p>

                    <div className="book-decoration">
                        <span>📕</span>
                        <span>📗</span>
                        <span>📘</span>
                        <span>📙</span>
                    </div>

                    <p className="welcome-bottom">
                        Read More. Learn More. Grow More.
                    </p>
                </div>
            </div>

            <div className="login-side">

                <div className="login-card">

                    <div className="login-icon">🔐</div>

                    <h2>Welcome Back!</h2>

                    <p className="login-subtitle">
                        Sign in to continue your reading journey.
                    </p>

                    <form onSubmit={handleLogin} className="login-form">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {message && (
                            <p className="login-error">{message}</p>
                        )}

                        <button type="submit" disabled={loading}>
                            {loading ? 'Logging in...' : 'Login to Your Account →'}
                        </button>

                    </form>

                    <p className="login-footer">
                        Your next great read is waiting for you.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;
