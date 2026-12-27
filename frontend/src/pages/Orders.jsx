import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Orders() {
    const location = useLocation();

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
                <p className="page-kicker">Your Account</p>
                <h1>My Orders</h1>
                <p className="page-sub">
                    Everything you have ordered from The Reading Room, newest
                    first.
                </p>
            </div>

            {successMessage && (
                <p className="success-banner">✓ {successMessage}</p>
            )}

            {orders.length === 0 ? (
                <p className="empty-note">You have not placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <article className="order-card" key={order.id}>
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

                        <div>
                            <div className="order-total-amount">
                                Rs. {Number(order.totalAmount).toLocaleString("en-PK")}
                            </div>
                            <span className="order-status">{order.status}</span>
                        </div>

                        <div className="order-items">
                            {order.items?.map((item) => (
                                <p key={item.id}>
                                    {item.book?.title || "Book"} — Quantity: {item.quantity}
                                </p>
                            ))}
                        </div>
                    </article>
                ))
            )}
        </div>
    );
}

export default Orders;
