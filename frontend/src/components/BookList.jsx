
import BookCard from "./BookCard";

function BookList({ books }) {
  return (
    <div className="book-list">
      <h2>Available Books</h2>

      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
