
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
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Unable to fetch orders"
                    );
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

    if (loading) return <h2>Loading your orders...</h2>;

    if (error) return <h2>Error: {error}</h2>;

    return (
        <div className="orders-page">
            <h1>My Orders</h1>

            {successMessage && (
                <p style={{ color: "green" }}>
                    {successMessage}
                </p>
            )}

            {orders.length === 0 ? (
                <p>You have not placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order.id}>
                        <h3>Order #{order.id}</h3>

                        <p>
                            Date: {new Date(order.orderDate).toLocaleDateString()}
                        </p>

                        <p>Total: Rs. {order.totalAmount}</p>

                        <p>Status: {order.status}</p>

                        {order.items?.map((item) => (
                            <p key={item.id}>
                                {item.book?.title || "Book"} -
                                Quantity: {item.quantity}
                            </p>
                        ))}
                    </div>
                ))
            )}
        </div>
    );
}

export default Orders;
