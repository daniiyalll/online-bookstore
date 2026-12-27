import { useNavigate } from "react-router-dom";

const SPINE_COLOURS = ["#17463a", "#8a4b38", "#31556e", "#6d5a2e", "#4c3a5e", "#7a3b4f"];

function BookCard({ book }) {
    const navigate = useNavigate();
    const spine = SPINE_COLOURS[(book.id - 1) % SPINE_COLOURS.length];

    return (
        <article className="book-card">
            <div className="book-spine" style={{ background: spine }}>
                {book.title.charAt(0)}
            </div>

            <div className="book-card-content">
                <span className="book-category">{book.category}</span>
                <h3>{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-stock">
                    {book.stock > 0 ? `${book.stock} copies in stock` : "Out of stock"}
                </p>
            </div>

            <div className="book-card-side">
                <span className="book-price">Rs. {Number(book.price).toLocaleString("en-PK")}</span>
                <button
                    className="book-order-button"
                    onClick={() => navigate(`/books/${book.id}`)}
                >
                    View Details
                </button>
            </div>
        </article>
    );
}

export default BookCard;
