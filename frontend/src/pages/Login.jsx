import React, { useState } from "react";
import { Link } from "react-router-dom";

const BACKDROP_COVERS = [
    "/covers/peer-e-kamil.svg",
    "/covers/harry-potter.svg",
    "/covers/jannat-ke-pattay.svg",
    "/covers/gone-girl.svg",
    "/covers/the-hobbit.svg",
    "/covers/namal.svg",
    "/covers/dune.svg",
    "/covers/pride-and-prejudice.svg",
    "/covers/mushaf.svg",
    "/covers/sherlock-holmes.svg",
    "/covers/aab-e-hayat.svg",
    "/covers/the-great-gatsby.svg",
];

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

    return (
        <div className="login-page">
            <div className="login-backdrop" aria-hidden="true">
                {BACKDROP_COVERS.map((src) => (
                    <img key={src} src={src} alt="" />
                ))}
            </div>
            <div className="login-shade" />

            <header className="login-topbar">
                <span className="brand-logo">
                    BOOK<span>FLIX</span>
                </span>
            </header>

            <main className="login-card">
                <h1>Sign In</h1>
                <p className="login-subtitle">
                    Unlimited novels, trending now. Sign in to continue.
                </p>

                <form onSubmit={handleLogin} className="login-form">
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        aria-label="Email address"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        aria-label="Password"
                    />
                    {message && <p className="login-error">{message}</p>}
                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="login-footer">
                    New to BookFlix?{" "}
                    <Link to="/register" className="auth-link">
                        Sign up now
                    </Link>
                </p>
                <p className="login-categories">
                    Urdu Novels · Fiction &amp; Fantasy · Mystery &amp;
                    Thriller · Romance &amp; Classics
                </p>
            </main>
        </div>
    );
}

export default Login;
