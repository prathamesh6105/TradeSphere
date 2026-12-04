import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = ({ username }) => {
  const [balance, setBalance] = useState(0);
  const [usedMargin, setUsedMargin] = useState(0);
  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/userFunds", { withCredentials: true })
      .then((res) => {
        if (res.data.success) {
          setBalance(res.data.balance);
          setUsedMargin(res.data.usedMargin);
        }
      })
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:3002/allHoldings", { withCredentials: true })
      .then((res) => {
        setHoldings(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const totalInvestment = holdings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0
  );
  const currentValue = holdings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0
  );
  const totalPnL = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? ((totalPnL / totalInvestment) * 100).toFixed(2) : "0.00";

  return (
    <>
      <div className="username">
        <h6>Hi, {username ? username : "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹{balance.toFixed(2)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>₹{usedMargin.toFixed(2)}</span>{" "}
            </p>
            <p>
              Opening balance <span>₹500.00</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={totalPnL >= 0 ? "profit" : "loss"}>
              ₹{totalPnL.toFixed(2)} <small>{pnlPercent}%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>₹{currentValue.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>₹{totalInvestment.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;