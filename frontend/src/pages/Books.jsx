import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import AddBookForm from "../components/AddBookForm";
import { CATEGORY_ROWS } from "../data/bookMeta";

function Books({ user }) {
    const [searchParams] = useSearchParams();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
    const [category, setCategory] = useState("All");
    const [notice, setNotice] = useState("");

    const isAdmin = user?.role === "admin";

    const fetchBooks = useCallback(async (showLoading = true) => {
        try {
            if (showLoading) setLoading(true);
            setError("");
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
            if (showLoading) setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBooks();
    }, [fetchBooks]);

    const handleBookAdded = () => fetchBooks(false);

    const handleDelete = async (book) => {
        if (!window.confirm(`Delete "${book.title}" from BookFlix?`)) return;
        try {
            const response = await fetch(
                `http://localhost:5000/api/books/${book.id}`,
                { method: "DELETE", credentials: "include" }
            );
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Delete failed");
            }
            setNotice(`"${book.title}" deleted.`);
            fetchBooks(false);
        } catch (err) {
            setNotice(err.message);
        }
    };

    const categories = [
        "All",
        ...CATEGORY_ROWS.filter((c) => books.some((b) => b.category === c)),
        ...[...new Set(books.map((b) => b.category))].filter(
            (c) => !CATEGORY_ROWS.includes(c)
        ),
    ];

    const filteredBooks = books.filter((book) => {
        const q = searchTerm.toLowerCase();
        const matchesSearch =
            book.title.toLowerCase().includes(q) ||
            book.author.toLowerCase().includes(q);
        const matchesCategory =
            category === "All" || book.category === category;
        return matchesSearch && matchesCategory;
    });

    if (loading) return <p className="state-message">Loading books...</p>;
    if (error) return <p className="state-message error">Error: {error}</p>;

    return (
        <div className="books-page">
            <div className="page-head">
                <h1>Browse Books</h1>
                <p className="page-sub">
                    {books.length} novels streaming on BookFlix — Urdu
                    bestsellers, fantasy, mystery and classics.
                </p>
            </div>

            {isAdmin && <AddBookForm onBookAdded={handleBookAdded} />}
            {notice && <p className="books-notice">{notice}</p>}

            <div className="browse-controls">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <div className="category-chips">
                    {categories.map((c) => (
                        <button
                            key={c}
                            type="button"
                            className={`chip ${category === c ? "active" : ""}`}
                            onClick={() => setCategory(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {filteredBooks.length > 0 ? (
                <BookList
                    books={filteredBooks}
                    isAdmin={isAdmin}
                    onDelete={handleDelete}
                />
            ) : (
                <p className="empty-note">No books match your search.</p>
            )}
        </div>
    );
}

export default Books;
