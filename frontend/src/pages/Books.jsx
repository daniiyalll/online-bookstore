import { useCallback, useEffect, useState } from "react";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import AddBookForm from "../components/AddBookForm";

function Books({ user }) {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [notice, setNotice] = useState("");

    const isAdmin = user?.role === "admin";

    const fetchBooks = useCallback(async (showLoading = true) => {
        try {
            if (showLoading) setLoading(true);
            setError("");

            const response = await fetch("http://localhost:5000/api/books");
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

    const handleBookAdded = () => {
        // Silent refresh so the Add Book success message stays visible.
        fetchBooks(false);
    };

    const handleDelete = async (book) => {
        const confirmed = window.confirm(
            `Delete "${book.title}" from the catalogue?`
        );
        if (!confirmed) return;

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
                    Every title currently on our shelves, with covers, prices
                    and live stock. Search by title, then open a book to see
                    details and place an order.
                </p>
            </div>

            {isAdmin && <AddBookForm onBookAdded={handleBookAdded} />}

            {notice && <p className="books-notice">{notice}</p>}

            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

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
