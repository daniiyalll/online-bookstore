
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>📚 BookNest</h2>

            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/books">Books</Link></li>
                <li><Link to="/orders">My Orders</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;
