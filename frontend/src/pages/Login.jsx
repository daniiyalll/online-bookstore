import React, { useState } from "react";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ email, password }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Login failed");
                return;
            }

            if (data.success) {
                onLogin(data.user);
            }
        } catch (error) {
            setMessage("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    const spines = [
        ["#17463a", 120], ["#8a4b38", 92], ["#c98a2d", 138],
        ["#31556e", 104], ["#4c3a5e", 126], ["#7a3b4f", 88],
        ["#1e5a4a", 112],
    ];

    return (
        <div className="login-page">
            <section className="login-brand-panel">
                <div className="sidebar-brand">
                    <div className="brand-monogram">RR</div>
                    <div>
                        <h2>The Reading Room</h2>
                        <p>Online Bookstore</p>
                    </div>
                </div>

                <div className="login-quote">
                    <h1>Good books, kept in good order.</h1>
                    <p>
                        Browse the shelves, reserve your copy and track your
                        orders — all from one quiet corner of the internet.
                    </p>
                    <div className="spine-row" aria-hidden="true">
                        {spines.map(([colour, height], i) => (
                            <span key={i} style={{ background: colour, height }} />
                        ))}
                    </div>
                </div>

                <p className="login-panel-note">
                    Programming · Databases · Artificial Intelligence · Web
                </p>
            </section>

            <section className="login-side">
                <div className="login-card">
                    <p className="page-kicker">Members</p>
                    <h2>Sign in</h2>
                    <p className="login-subtitle">
                        Welcome back. Sign in with your bookstore account to
                        continue browsing.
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

                        {message && <p className="login-error">{message}</p>}

                        <button type="submit" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <p className="login-footer">
                        New here? Ask the store admin to create your account.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default Login;
