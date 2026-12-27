
import { useNavigate } from "react-router-dom";

function BookCard({ book }) {
    const navigate = useNavigate();

    return (
        <div className="book-card">
            <div className="book-cover">
                <span className="cover-icon">📖</span>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
            </div>

            <div className="book-card-content">
                <span className="book-category">{book.category}</span>

                <h3>{book.title}</h3>

                <p className="book-author">
                    By {book.author}
                </p>

                <div className="book-card-bottom">
                    <strong>Rs. {book.price}</strong>
                    <span className="book-rating">★ Featured</span>
                </div>

                <button
                    className="book-order-button"
                    onClick={() => navigate(`/books/${book.id}`)}
                >
                    View Details →
                </button>
            </div>
        </div>
    );
}

export default BookCard;
