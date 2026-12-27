
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <h1>Welcome to BookNest!</h1>

            <h2>Discover Your Next Favorite Book</h2>

            <p>
                Explore programming, artificial intelligence,
                web development and many more books.
            </p>

            <button onClick={() => navigate("/books")}>
                Explore Books
            </button>
        </div>
    );
}

export default Home;
