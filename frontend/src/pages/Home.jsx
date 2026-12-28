import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookRow from "../components/BookRow";
import BookCover from "../components/BookCover";
import { metaFor, CATEGORY_ROWS } from "../data/bookMeta";

const TRENDING_TITLES = [
    "Peer-e-Kamil",
    "Harry Potter and the Philosopher's Stone",
    "Jannat Ke Pattay",
    "And Then There Were None",
    "Namal",
    "The Hobbit",
    "Gone Girl",
    "The Alchemist",
    "Mushaf",
    "Dune",
];

function Home() {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/books?limit=100"
                );
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || "Failed to fetch books");
                }
                setBooks(result.data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, []);

    if (loading) return <p className="state-message">Loading BookFlix...</p>;
    if (error) return <p className="state-message error">Error: {error}</p>;

    const byTitle = (title) =>
        books.find((b) => b.title.toLowerCase() === title.toLowerCase());
    const trending = TRENDING_TITLES.map(byTitle).filter(Boolean);
    const featured =
        byTitle("Peer-e-Kamil") || trending[0] || books[0];
    const featuredMeta = featured ? metaFor(featured) : null;
    const extraCategories = [
        ...new Set(books.map((b) => b.category)),
    ].filter((c) => !CATEGORY_ROWS.includes(c));

    return (
        <div className="home-page">
            {featured && (
                <section className="hero-banner">
                    <div className="hero-backdrop" aria-hidden="true">
                        <BookCover book={featured} />
                    </div>
                    <div className="hero-fade" />
                    <div className="hero-content">
                        <p className="hero-eyebrow">
                            <span className="hero-b">B</span> BOOKFLIX TRENDING
                            #1 IN PAKISTAN TODAY
                        </p>
                        <h1 className="hero-title">{featured.title}</h1>
                        <p className="hero-meta">
                            {featuredMeta?.match && (
                                <span className="match-score">
                                    {featuredMeta.match}% Match
                                </span>
                            )}
                            <span>{featured.category}</span>
                            <span>by {featured.author}</span>
                            <span className="hero-price">
                                Rs. {Number(featured.price).toLocaleString("en-PK")}
                            </span>
                        </p>
                        <p className="hero-desc">
                            {featuredMeta?.description ||
                                "One of the most loved novels on BookFlix right now."}
                        </p>
                        <div className="hero-actions">
                            <button
                                className="btn-play"
                                onClick={() => navigate(`/books/${featured.id}`)}
                            >
                                ▶ Order Now
                            </button>
                            <button
                                className="btn-info"
                                onClick={() => navigate("/books")}
                            >
                                ⓘ Browse All Books
                            </button>
                        </div>
                    </div>
                </section>
            )}

            <div className="rows-stack">
                <BookRow title="🔥 Trending Now" books={trending} ranked />
                {CATEGORY_ROWS.map((category) => (
                    <BookRow
                        key={category}
                        title={category}
                        books={books.filter((b) => b.category === category)}
                    />
                ))}
                {extraCategories.map((category) => (
                    <BookRow
                        key={category}
                        title={category}
                        books={books.filter((b) => b.category === category)}
                    />
                ))}
                <BookRow title="All Books" books={books} />
            </div>
        </div>
    );
}

export default Home;
