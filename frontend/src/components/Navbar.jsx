import { NavLink } from "react-router-dom";

// Sidebar navigation for The Reading Room.
function Navbar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div className="brand-monogram">RR</div>
                <div>
                    <h2>The Reading Room</h2>
                    <p>Online Bookstore</p>
                </div>
            </div>

            <div className="sidebar-rule" />

            <nav>
                <ul>
                    <li>
                        <NavLink to="/" end>
                            <span className="nav-index">01</span> Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/books">
                            <span className="nav-index">02</span> Browse Books
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/orders">
                            <span className="nav-index">03</span> My Orders
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <p className="sidebar-note">
                “A room without books is like a body without a soul.”
            </p>
        </aside>
    );
}

export default Navbar;
