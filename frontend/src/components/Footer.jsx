import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <h2>The Reading Room</h2>
                    <p>
                        A small online bookstore for students — programming,
                        databases, artificial intelligence and the web.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Browse</h3>
                    <Link to="/">Home</Link>
                    <Link to="/books">Browse Books</Link>
                    <Link to="/orders">My Orders</Link>
                </div>

                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p>support@thereadingroom.pk</p>
                    <p>Open every day, from your browser.</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 The Reading Room — Online Bookstore.</p>
                <p>Built with React, Express and PostgreSQL.</p>
            </div>
        </footer>
    );
}

export default Footer;
