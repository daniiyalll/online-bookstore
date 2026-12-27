
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);
    const [quantity, setQuantity] = useState(1);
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

    const handleOrder = async (e) => {
        e.preventDefault();

        try {
            setOrderLoading(true);
            setOrderMessage("");

            const response = await fetch(
                "http://localhost:5000/api/orders",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        bookId: Number(id),
                        quantity: Number(quantity)
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Order failed");
            }

            navigate("/orders", {
                state: {
                    successMessage: result.message
                }
            });

        } catch (err) {
            setOrderMessage(err.message);
        } finally {
            setOrderLoading(false);
        }
    };

    if (loading) return <h2>Loading book details...</h2>;
    if (error) return <h2>Error: {error}</h2>;
    if (!book) return <h2>Book not found</h2>;

    return (
        <div className="book-details">
            <h1>{book.title}</h1>

            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Category:</strong> {book.category}</p>
            <p><strong>Price:</strong> Rs. {book.price}</p>
            <p><strong>Available Stock:</strong> {book.stock}</p>

            <form onSubmit={handleOrder}>
                <label>Quantity:</label>

                <input
                    type="number"
                    min="1"
                    max={book.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    disabled={orderLoading || book.stock <= 0}
                >
                    {orderLoading ? "Placing Order..." : "Place Order"}
                </button>
            </form>

            {orderMessage && (
                <p style={{ color: "red" }}>{orderMessage}</p>
            )}

            <button onClick={() => navigate("/books")}>
                Back to Books
            </button>
        </div>
    );
}

export default BookDetails;
