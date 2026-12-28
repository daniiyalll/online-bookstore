import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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

function Register({ onRegister }) {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");

        if (name.trim().length < 2) {
            setMessage("Please enter your full name");
            return;
        }
        if (password.length < 6) {
            setMessage("Password must be at least 6 characters");
            return;
        }
        if (password !== confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ name: name.trim(), email, password }),
                }
            );
            const data = await response.json();
            if (!response.ok) {
                setMessage(data.message || "Registration failed");
                return;
            }
            if (data.success) {
                onRegister(data.user);
                navigate("/");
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
                <h1>Create Account</h1>
                <p className="login-subtitle">
                    Join BookFlix and start ordering trending novels today.
                </p>

                <form onSubmit={handleRegister} className="login-form">
                    <input
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        aria-label="Full name"
                    />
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
                        placeholder="Password (at least 6 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        aria-label="Password"
                    />
                    <input
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        aria-label="Confirm password"
                    />
                    {message && <p className="login-error">{message}</p>}
                    <button type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Sign Up"}
                    </button>
                </form>

                <p className="login-footer">
                    Already have an account?{" "}
                    <Link to="/" className="auth-link">
                        Sign in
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

export default Register;
