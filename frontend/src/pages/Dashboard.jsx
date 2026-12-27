
import React, { useState } from 'react';

function Dashboard({ user, onLogout }) {

    const [message, setMessage] = useState('');

    const handleLogout = async () => {
        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/logout',
                {
                    method: 'POST',
                    credentials: 'include'
                }
            );

            const data = await response.json();

            if (response.ok) {
                onLogout();
            } else {
                setMessage(data.message || 'Logout failed');
            }

        } catch (error) {
            setMessage('Unable to connect to server');
        }
    };

    return (
        <div className="dashboard-container">

            <div className="dashboard-topbar">
                <div className="dashboard-brand">
                    📚 BookNest
                </div>

                <span className="dashboard-status">
                    ● Account Active
                </span>
            </div>

            <div className="dashboard-welcome">

                <div>
                    <span className="dashboard-tag">
                        YOUR PERSONAL SPACE
                    </span>

                    <h1>
                        Welcome back, {user.name}!
                    </h1>

                    <p>
                        We're happy to have you here.
                        Continue exploring your world of books.
                    </p>
                </div>

                <div className="dashboard-book-icon">
                    📚
                </div>

            </div>

            <div className="profile-card">

                <div className="profile-heading">
                    <div className="profile-avatar">
                        {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2>{user.name}</h2>
                        <span className="role-badge">
                            {user.role}
                        </span>
                    </div>
                </div>

                <div className="profile-details">

                    <div className="profile-detail">
                        <span>✉️ Email Address</span>
                        <strong>{user.email}</strong>
                    </div>

                    <div className="profile-detail">
                        <span>👤 Account Role</span>
                        <strong>{user.role}</strong>
                    </div>

                </div>

                <div className="dashboard-info">

                    {user.role === 'admin' ? (
                        <>
                            <h3>⚙️ Admin Dashboard</h3>
                            <p>
                                Manage books and keep your bookstore organized.
                            </p>
                        </>
                    ) : (
                        <>
                            <h3>📖 Customer Dashboard</h3>
                            <p>
                                Browse your favorite books and explore new knowledge.
                            </p>
                        </>
                    )}

                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout →
                </button>

                {message && (
                    <p className="dashboard-error">{message}</p>
                )}

            </div>

        </div>
    );
}

export default Dashboard;
