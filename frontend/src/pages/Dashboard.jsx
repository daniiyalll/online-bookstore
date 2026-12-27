import React, { useState } from "react";

// Compact account bar shown above every page after login.
function Dashboard({ user, onLogout }) {
    const [message, setMessage] = useState("");

    const handleLogout = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/logout",
                { method: "POST", credentials: "include" }
            );

            const data = await response.json();

            if (response.ok) {
                onLogout();
            } else {
                setMessage(data.message || "Logout failed");
            }
        } catch (error) {
            setMessage("Unable to connect to server");
        }
    };

    return (
        <header className="dashboard-container account-bar">
            <div className="account-who">
                <div className="account-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h2>Welcome back, {user.name}</h2>
                    <p>{user.email}</p>
                </div>
                <span className="role-badge">{user.role}</span>
            </div>

            <div className="account-actions">
                <span className="account-status">● Signed in</span>
                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
                {message && <span className="dashboard-error">{message}</span>}
            </div>
        </header>
    );
}

export default Dashboard;
