import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BookCover from "../components/BookCover";

function Orders() {
    const location = useLocation();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const successMessage = location.state?.successMessage;

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/orders/my-orders",
                    { method: "GET", credentials: "include" }
                );
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || "Unable to fetch orders");
                }
                setOrders(result.data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <p className="state-message">Loading your orders...</p>;
    if (error) return <p className="state-message error">Error: {error}</p>;

    return (
        <div className="orders-page">
            <div className="page-head">
                <h1>My Orders</h1>
                <p className="page-sub">
                    Everything you have ordered from BookFlix, newest first.
                </p>
            </div>

            {successMessage && (
                <p className="success-banner">✓ {successMessage}</p>
            )}

            {orders.length === 0 ? (
                <div className="empty-orders">
                    <p className="empty-note">You have not placed any orders yet.</p>
                    <button className="btn-play" onClick={() => navigate("/books")}>
                        ▶ Browse Trending Books
                    </button>
                </div>
            ) : (
                orders.map((order) => (
                    <article className="order-card" key={order.id}>
                        <div className="order-head">
                            <div>
                                <h3>Order #{order.id}</h3>
                                <p className="order-date">
                                    {new Date(order.orderDate).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                            <div className="order-head-right">
                                <span className="order-total-amount">
                                    Rs. {Number(order.totalAmount).toLocaleString("en-PK")}
                                </span>
                                <span className="order-status">{order.status}</span>
                            </div>
                        </div>
                        <div className="order-items">
                            {order.items?.map((item) => (
                                <div className="order-item" key={item.id}>
                                    {item.book && (
                                        <span className="order-item-cover">
                                            <BookCover book={item.book} />
                                        </span>
                                    )}
                                    <span>
                                        {item.book?.title || "Book"} — Quantity:{" "}
                                        {item.quantity}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </article>
                ))
            )}
        </div>
    );
}

export default Orders;
