import BookCard from "./BookCard";

function BookList({ books, isAdmin = false, onDelete }) {
    return (
        <section className="book-list">
            <div className="book-list-head">
                <h2>On the shelves</h2>
                <span>
                    {books.length} {books.length === 1 ? "title" : "titles"}
                </span>
            </div>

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
