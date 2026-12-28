import { useState } from "react";

function OrderForm({ book, onSubmit }) {
    const [quantity, setQuantity] = useState(1);
    const [customerName, setCustomerName] = useState("");
    const [email, setEmail] = useState("");

    const totalPrice = Number(book.price) * quantity;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ bookId: book.id, quantity, customerName, email });
    };

    return (
        <section className="checkout-section">
            <div className="checkout-heading">
                <span>BookFlix Checkout</span>
                <h2>Order this book</h2>
                <p>Confirm your details and your copy will be on its way.</p>
            </div>

            <form className="order-form-card" onSubmit={handleSubmit}>
                <div className="order-book-summary">
                    <div className="order-book-icon">{book.title.charAt(0)}</div>
                    <div>
                        <span className="summary-label">SELECTED BOOK</span>
                        <h3>{book.title}</h3>
                        <p>by {book.author}</p>
                    </div>
                </div>

                <div className="order-form-fields">
                    <div className="order-field">
                        <label>Quantity</label>
                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) =>
                                setQuantity(Math.max(1, Number(e.target.value) || 1))
                            }
                            required
                        />
                    </div>

                    <div className="order-field">
                        <label>Customer Name</label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="order-field">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="order-total">
                    <span>Total Amount</span>
                    <strong>Rs. {totalPrice.toLocaleString("en-PK")}</strong>
                </div>

                <button type="submit" className="checkout-button">
                    Place Order
                </button>

                <p className="checkout-note">
                    Payment is collected on delivery.
                </p>
            </form>
        </section>
    );
}

export default OrderForm;
