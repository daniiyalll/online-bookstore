import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import OrderForm from "../components/OrderForm";
import BookCover from "../components/BookCover";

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


    return (
        <div className="book-details">
            <button className="back-link" onClick={() => navigate("/books")}>
                ← Back to Books
            </button>

            <div className="details-grid">
                <div className="details-cover-wrap">
                    <BookCover book={book} className="details-cover-img" />
                </div>

                <div className="details-meta">
                    <span className="book-category">{book.category}</span>
                    <h1>{book.title}</h1>
                    <p className="details-author">by {book.author}</p>

                    <div className="details-facts">
                        <div>
                            <span>Price</span>
                            <strong>Rs. {Number(book.price).toLocaleString("en-PK")}</strong>
                        </div>
                        <div>
                            <span>Category</span>
                            <strong>{book.category}</strong>
                        </div>
                        <div>
                            <span>In Stock</span>
                            <strong>{book.stock} copies</strong>
                        </div>
                    </div>

                    <OrderForm book={book} onSubmit={handleOrder} />

                    {orderLoading && (
                        <p className="checkout-note">Placing your order...</p>
                    )}
                    {orderMessage && <p className="order-error">{orderMessage}</p>}
                </div>
            </div>
        </div>
    );
}

export default BookDetails;
