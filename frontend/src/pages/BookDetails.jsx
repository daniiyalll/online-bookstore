import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import OrderForm from "../components/OrderForm";
import BookCover from "../components/BookCover";
import { metaFor } from "../data/bookMeta";

function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [orderLoading, setOrderLoading] = useState(false);
    const [error, setError] = useState("");
    const [orderMessage, setOrderMessage] = useState("");

    useEffect(() => {
        const fetchBook = async () => {
            try {
                setLoading(true);
                setError("");
                const response = await fetch(
                    `http://localhost:5000/api/books/${id}`
                );
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || "Book not found");
                }
                setBook(result.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchBook();
    }, [id]);

    const handleOrder = async (orderData) => {
        try {
            setOrderLoading(true);
            setOrderMessage("");
            const response = await fetch("http://localhost:5000/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    bookId: Number(id),
                    quantity: Number(orderData.quantity),
                }),
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Order failed");
            }
            navigate("/orders", {
                state: { successMessage: result.message },
            });
        } catch (err) {
            setOrderMessage(err.message);
        } finally {
            setOrderLoading(false);
        }
    };

    if (loading) return <p className="state-message">Loading book details...</p>;
    if (error) return <p className="state-message error">Error: {error}</p>;
    if (!book) return <p className="state-message">Book not found</p>;

    const meta = metaFor(book);

    return (
        <div className="book-details">
            <section className="details-hero">
                <div className="hero-backdrop" aria-hidden="true">
                    <BookCover book={book} />
                </div>
                <div className="hero-fade" />
                <div className="details-hero-content">
                    <button className="back-link" onClick={() => navigate("/books")}>
                        ← Back to Books
                    </button>
                    <p className="hero-eyebrow">
                        <span className="hero-b">B</span> BOOKFLIX ORIGINAL NOVEL
                    </p>
                    <h1 className="hero-title">{book.title}</h1>
                    <p className="hero-meta">
                        {meta?.match && (
                            <span className="match-score">{meta.match}% Match</span>
                        )}
                        <span>{book.category}</span>
                        <span>by {book.author}</span>
                        <span className="hero-price">
                            Rs. {Number(book.price).toLocaleString("en-PK")}
                        </span>
                        <span>{book.stock} copies in stock</span>
                    </p>
                    <p className="hero-desc">
                        {meta?.description ||
                            "A BookFlix pick, ready to order and delivered to your door."}
                    </p>
                </div>
                <div className="details-poster">
                    <BookCover book={book} />
                </div>
            </section>

            <div className="details-order">
                <OrderForm book={book} onSubmit={handleOrder} />
                {orderLoading && (
                    <p className="checkout-note">Placing your order...</p>
                )}
                {orderMessage && <p className="order-error">{orderMessage}</p>}
            </div>
        </div>
    );
}

export default BookDetails;
