import React, { useState, useEffect } from "react";

const Order = () => {
    const [orders, setOrders] = useState([]);

    // Fetch orders when component loads
    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch("http://127.0.0.1:8000/order/all/",{
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("access")}`,
              },
            });
            const data = await response.json();
            setOrders(data);
        } catch (err) {
            console.error("Failed to fetch orders", err);
        }
    };

    // Handle order cancellation (Remove the entire order)
    const handleCancel = async (orderId) => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/order/cancel/${orderId}/`, {
                method: "DELETE",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
            });

            if (!response.ok) {
                throw new Error("Failed to delete order");
            }

            // Update state to remove the canceled order
            setOrders(orders.filter(order => order.id !== orderId));
        } catch (err) {
            alert("Failed to cancel order");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>My Orders</h2>
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ccc" }}>
                <thead>
                    <tr style={{ background: "#f0f0f0" }}>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Order ID</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Product</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Price</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Quantity</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Address</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Order Date</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Image</th>
                        <th style={{ border: "1px solid #ccc", padding: "10px" }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <React.Fragment key={order.id}>
                            {order.cart.map((cartItem, index) => (
                                <tr key={cartItem.id} style={{ border: "1px solid #ccc" }}>
                                    {index === 0 && (
                                        <td style={{ border: "1px solid #ccc", padding: "10px" }} rowSpan={order.cart.length}>
                                            {order.id}
                                        </td>
                                    )}
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{cartItem.product.name}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>${cartItem.product.price}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{cartItem.quantity}</td>
                                    {index === 0 && (
                                        <>
                                            <td style={{ border: "1px solid #ccc", padding: "10px" }} rowSpan={order.cart.length}>
                                                {order.address}
                                            </td>
                                            <td style={{ border: "1px solid #ccc", padding: "10px" }} rowSpan={order.cart.length}>
                                                {new Date(order.order_date).toLocaleString()}
                                            </td>
                                        </>
                                    )}
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        <img src={cartItem.product.image_url} alt="Product" style={{ width: "50px", height: "50px" }} />
                                    </td>
                                    {index === 0 && (
                                        <td style={{ border: "1px solid #ccc", padding: "10px" }} rowSpan={order.cart.length}>
                                            <button 
                                                style={{ background: "red", color: "white", padding: "5px 10px", border: "none", cursor: "pointer" }}
                                                onClick={() => handleCancel(order.id)}
                                            >
                                                Cancel Order
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </React.Fragment>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Order;
