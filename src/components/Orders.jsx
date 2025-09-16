import React, { useEffect, useState } from "react";
import axios from "axios";

const Orders = ({ userId }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/orders/${userId}`);
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrders([]);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="mb-4">
      <h2>My Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((order) => (
        <div key={order.id} className="card mb-2">
          <div className="card-body">
            <p>
              <strong>Order ID:</strong> {order.id} | <strong>Total:</strong> ₹{order.totalAmount} |{" "}
              <strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}
            </p>
            <ul className="list-group list-group-flush">
              {order.orderItems.map((item) => (
                <li key={item.id} className="list-group-item">
                  {item.book.title} x {item.quantity} = ₹{item.price}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
