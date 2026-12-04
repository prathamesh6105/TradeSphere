import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/allOrders", { withCredentials: true })
      .then((res) => {
        setAllOrders(res.data);
      });
  }, []);

  return (
    <>
      {allOrders.length === 0 ? (
        <div className="orders">
          <div className="no-orders">
            <p>You haven't placed any orders today</p>
            <Link to={"/"} className="btn">
              Get started
            </Link>
          </div>
        </div>
      ) : (
        <>
          <h3 className="title">Orders ({allOrders.length})</h3>

          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Type</th>
                  <th>Qty.</th>
                  <th>Price</th>
                  <th>Total Value</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {allOrders.map((order, index) => {
                  const isBuy = order.mode === "BUY";
                  const totalValue = (order.qty * order.price).toFixed(2);

                  return (
                    <tr key={order._id || index}>
                      <td>{order.name}</td>
                      <td>
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: "4px",
                            fontSize: "0.75rem",
                            fontWeight: "600",
                            backgroundColor: isBuy ? "#e6f4ea" : "#fce8e6",
                            color: isBuy ? "#137333" : "#c5221f",
                          }}
                        >
                          {order.mode}
                        </span>
                      </td>
                      <td>{order.qty}</td>
                      <td>₹{Number(order.price).toFixed(2)}</td>
                      <td>₹{totalValue}</td>
                      <td className="profit">COMPLETED</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
};

export default Orders;