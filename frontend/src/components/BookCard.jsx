import { useNavigate } from "react-router-dom";
import BookCover from "./BookCover";

function BookCard({ book, isAdmin = false, onDelete }) {
    const navigate = useNavigate();
    const inStock = book.stock > 0;

    return (
        <article className="book-card">
            <button
                type="button"
                className="book-cover-wrap"
                onClick={() => navigate(`/books/${book.id}`)}
                aria-label={`View ${book.title}`}
            >
                <BookCover book={book} />
            </button>

            <div className="book-card-content">
                <span className="book-category">{book.category}</span>
                <h3>{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className={`book-stock ${inStock ? "in-stock" : "out-stock"}`}>
                    {inStock ? `${book.stock} copies in stock` : "Out of stock"}
                </p>
            </div>

            <div className="book-card-side">
                <span className="book-price">
                    Rs. {Number(book.price).toLocaleString("en-PK")}
                </span>
                <button
                    className="book-order-button"
                    onClick={() => navigate(`/books/${book.id}`)}
                >
                    View Details
                </button>
                {isAdmin && onDelete && (
                    <button
                        className="book-delete-button"
                        onClick={() => onDelete(book)}
                    >
                        Delete
                    </button>
                )}
            </div>
        </article>
    );
}

export default BookCard;
