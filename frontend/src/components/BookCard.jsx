import { useNavigate } from "react-router-dom";
import BookCover from "./BookCover";
import { metaFor } from "../data/bookMeta";

// Netflix-style poster card: cover first, details slide up on hover.
function BookCard({ book, isAdmin = false, onDelete, rank }) {
    const navigate = useNavigate();
    const inStock = book.stock > 0;
    const match = metaFor(book)?.match;

    return (
        <article className={`poster-card ${rank ? "ranked" : ""}`}>
            {rank ? <span className="rank-number">{rank}</span> : null}
            <button
                type="button"
                className="poster-cover"
                onClick={() => navigate(`/books/${book.id}`)}
                aria-label={`View ${book.title}`}
            >
                <BookCover book={book} />
                <span className="poster-shade" />
                <span className="poster-info">
                    <span className="poster-title">{book.title}</span>
                    <span className="poster-author">by {book.author}</span>
                    <span className="poster-meta">
                        {match ? (
                            <span className="match-score">{match}% Match</span>
                        ) : null}
                        <span className="poster-price">
                            Rs. {Number(book.price).toLocaleString("en-PK")}
                        </span>
                        <span className={inStock ? "stock-ok" : "stock-out"}>
                            {inStock ? `${book.stock} in stock` : "Out of stock"}
                        </span>
                    </span>
                    <span className="poster-category">{book.category}</span>
                </span>
            </button>
            {isAdmin && onDelete && (
                <button className="poster-delete" onClick={() => onDelete(book)}>
                    Delete
                </button>
            )}
        </article>
    );
}

export default BookCard;
