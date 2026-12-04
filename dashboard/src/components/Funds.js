import React, { useState, useEffect } from "react";
import axios from "axios";

const Funds = () => {
  const [balance, setBalance] = useState(500);
  const [usedMargin, setUsedMargin] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [activeAction, setActiveAction] = useState(null); // "ADD" or "WITHDRAW"
  const [amount, setAmount] = useState("");
  const [feedback, setFeedback] = useState({ text: "", isError: false });

  const fetchFunds = async () => {
    try {
      const res = await axios.get("http://localhost:3002/userFunds", {
        withCredentials: true,
      });
      if (res.data.success) {
        setBalance(res.data.balance);
        setUsedMargin(res.data.usedMargin);
        setTransactions(res.data.transactions);
      }
    } catch (err) {
      console.error("Error fetching funds:", err);
    }
  };

  useEffect(() => {
    fetchFunds();
  }, []);

  const handleTransaction = async (e) => {
    e.preventDefault();
    setFeedback({ text: "", isError: false });

    const endpoint =
      activeAction === "ADD"
        ? "http://localhost:3002/addFunds"
        : "http://localhost:3002/withdrawFunds";

    try {
      const res = await axios.post(
        endpoint,
        { amount: Number(amount) },
        { withCredentials: true }
      );

      if (res.data.success) {
        setBalance(res.data.balance);
        setTransactions(res.data.transactions);
        setFeedback({ text: res.data.message, isError: false });
        setAmount("");
        setActiveAction(null);
      } else {
        setFeedback({ text: res.data.message, isError: true });
      }
    } catch (err) {
      setFeedback({ text: "Transaction failed. Try again.", isError: true });
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <button
          className="btn btn-green"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => {
            setActiveAction("ADD");
            setFeedback({ text: "", isError: false });
          }}
        >
          Add funds
        </button>
        <button
          className="btn btn-blue"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => {
            setActiveAction("WITHDRAW");
            setFeedback({ text: "", isError: false });
          }}
        >
          Withdraw
        </button>
      </div>

      {feedback.text && (
        <div
          style={{
            padding: "10px 15px",
            marginBottom: "15px",
            borderRadius: "4px",
            backgroundColor: feedback.isError ? "#fce8e6" : "#e6f4ea",
            color: feedback.isError ? "#c5221f" : "#137333",
            fontSize: "0.9rem",
            fontWeight: "500",
          }}
        >
          {feedback.text}
        </div>
      )}

      {activeAction && (
        <form
          onSubmit={handleTransaction}
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            marginBottom: "20px",
            padding: "15px",
            border: "1px solid #e0e0e0",
            borderRadius: "6px",
            backgroundColor: "#fafafa",
          }}
        >
          <strong style={{ fontSize: "0.9rem" }}>
            {activeAction === "ADD" ? "Add Funds (₹):" : "Withdraw Amount (₹):"}
          </strong>
          <input
            type="number"
            min="1"
            step="0.01"
            placeholder="Enter amount (e.g. 500)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            style={{
              padding: "8px 12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              width: "180px",
            }}
          />
          <button
            type="submit"
            className={activeAction === "ADD" ? "btn btn-green" : "btn btn-blue"}
            style={{ border: "none", cursor: "pointer", margin: 0 }}
          >
            Confirm
          </button>
          <button
            type="button"
            className="btn btn-grey"
            style={{ border: "none", cursor: "pointer", margin: 0 }}
            onClick={() => setActiveAction(null)}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">₹{balance.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">₹{usedMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">₹{balance.toFixed(2)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Signup Bonus</p>
              <p>₹500.00</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <span>
            <p>Transaction History ({transactions.length})</p>
          </span>

          {transactions.length === 0 ? (
            <p style={{ color: "#888", fontSize: "0.9rem" }}>
              No transactions yet.
            </p>
          ) : (
            <div className="order-table">
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx, idx) => {
                    const isCredit =
                      tx.type === "BONUS" ||
                      tx.type === "DEPOSIT" ||
                      tx.type === "SELL";
                    return (
                      <tr key={idx}>
                        <td>
                          <span
                            style={{
                              padding: "3px 8px",
                              borderRadius: "4px",
                              fontSize: "0.72rem",
                              fontWeight: "600",
                              backgroundColor: isCredit ? "#e6f4ea" : "#fce8e6",
                              color: isCredit ? "#137333" : "#c5221f",
                            }}
                          >
                            {tx.type}
                          </span>
                        </td>
                        <td style={{ fontSize: "0.82rem" }}>{tx.description}</td>
                        <td className={isCredit ? "profit" : "loss"}>
                          {isCredit ? "+" : "-"}₹{Number(tx.amount).toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Funds;