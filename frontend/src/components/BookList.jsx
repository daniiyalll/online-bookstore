import BookCard from "./BookCard";

// Poster grid used on the Browse page (map over books, props down).
function BookList({ books, isAdmin = false, onDelete }) {
    return (
        <section className="poster-grid">
            {books.map((book) => (
                <BookCard
                    key={book.id}
                    book={book}
                    isAdmin={isAdmin}
                    onDelete={onDelete}
                />
            ))}
        </section>
    );
}

export default BookList;
