import { useEffect, useState } from "react";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";

function Books() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);

                const response = await fetch("http://localhost:5000/api/books");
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

    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <p className="state-message">Loading books...</p>;
    }

    if (error) {
        return <p className="state-message error">Error: {error}</p>;
    }

    return (
        <div className="books-page">
            <div className="page-head">
                <p className="page-kicker">Catalogue</p>
                <h1>Browse Books</h1>
                <p className="page-sub">
                    Every title currently on our shelves. Search by title, then
                    open a book to see details and place an order.
                </p>
            </div>

            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            {filteredBooks.length > 0 ? (
                <BookList books={filteredBooks} />
            ) : (
                <p className="empty-note">No books match your search.</p>
            )}
        </div>
    );
}

export default Books;
