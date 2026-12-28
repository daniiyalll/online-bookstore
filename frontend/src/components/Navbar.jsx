import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

// Netflix-style top bar: transparent over the hero, solid black on scroll.
function Navbar({ user, onLogout }) {
    const [scrolled, setScrolled] = useState(false);
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/books${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
    };

    const handleLogout = async () => {
        try {
            await fetch("http://localhost:5000/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });
        } catch {
            // Still sign out locally if the server is unreachable.
        }
        onLogout();
    };

    return (
        <header className={`topbar ${scrolled ? "solid" : ""}`}>
            <NavLink to="/" className="brand-logo">
                BOOK<span>FLIX</span>
            </NavLink>

            <nav className="topnav">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/books">Books</NavLink>
                <NavLink to="/orders">My Orders</NavLink>
            </nav>

            <form className="topbar-search" onSubmit={handleSearch}>
                <span className="search-icon">⌕</span>
                <input
                    type="text"
                    placeholder="Titles, authors..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search books"
                />
            </form>

            <div className="topbar-user">
                <span className="user-avatar">
                    {user?.name?.charAt(0).toUpperCase() || "?"}
                </span>
                <span className="user-name">
                    {user?.name}
                    {user?.role === "admin" && (
                        <span className="role-badge">ADMIN</span>
                    )}
                </span>
                <button className="logout-button" onClick={handleLogout}>
                    Sign Out
                </button>
            </div>
        </header>
    );
}

export default Navbar;
