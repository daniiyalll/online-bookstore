import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-brand">
                BOOK<span>FLIX</span>
            </div>
            <p className="footer-tag">
                Urdu novels, fiction, mystery and classics — trending now,
                delivered to your door.
            </p>
            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/books">Browse Books</Link>
                <Link to="/orders">My Orders</Link>
            </div>
            <p className="footer-bottom">
                © 2026 BookFlix — Online Bookstore. Built with React, Express
                and PostgreSQL.
            </p>
        </footer>
    );
}

export default Footer;
