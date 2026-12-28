import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
    const [user, setUser] = useState(null);

    if (!user) {
        return (
            <Routes>
                <Route path="/register" element={<Register onRegister={setUser} />} />
                <Route path="*" element={<Login onLogin={setUser} />} />
            </Routes>
        );
    }

    return (
        <div className="app-shell">
            <Navbar user={user} onLogout={() => setUser(null)} />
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
    );
}

export default App;
