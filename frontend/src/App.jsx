import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
    const [user, setUser] = useState(null);

    if (!user) {
        return <Login onLogin={setUser} />;
    }

    return (
        <div className="app-shell">
            <Navbar />
            <div className="main-column">
                <Dashboard user={user} onLogout={() => setUser(null)} />
                <main className="page-body">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/books" element={<Books user={user} />} />
                        <Route path="/books/:id" element={<BookDetails />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </div>
    );
}

export default App;
