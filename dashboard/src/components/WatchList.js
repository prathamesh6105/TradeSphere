import React, { useState, useEffect, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist as fallbackWatchlist } from "../data/data";
import { DoughnutChart } from "./DoughnutChart";

const WatchList = () => {
  const [stocks, setStocks] = useState(fallbackWatchlist);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Backend API se initial real prices fetch karein
  useEffect(() => {
    const fetchLiveStocks = async () => {
      try {
        const res = await axios.get("http://localhost:3002/liveStocks");
        if (res.data && res.data.length > 0) {
          setStocks(
            res.data.map((s) => ({
              ...s,
              basePrice: s.price, // Reference price taaki percentage accurate rahe
            }))
          );
        }
      } catch (err) {
        console.error("Using fallback watchlist data:", err);
      }
    };

    fetchLiveStocks();
  }, []);

  // 2. Har 2.5 second mein real-time market tick (up/down fluctuation)
  useEffect(() => {
    const tickInterval = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          const base = stock.basePrice || stock.price;
          // -0.25% se +0.25% ke beech random live movement
          const changeFactor = (Math.random() - 0.49) * 0.005;
          const newPrice = Number((stock.price * (1 + changeFactor)).toFixed(2));
          const diffFromBase = ((newPrice - base) / base) * 100;
          const isDown = diffFromBase < 0;

          return {
            ...stock,
            basePrice: base,
            price: newPrice,
            percent: `${diffFromBase >= 0 ? "+" : ""}${diffFromBase.toFixed(2)}%`,
            isDown: isDown,
          };
        })
      );
    }, 2500);

    return () => clearInterval(tickInterval);
  }, []);

  const filteredStocks = stocks.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const labels = filteredStocks.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Live Price",
        data: filteredStocks.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: INFY, TCS, RELIANCE, WIPRO"
          className="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="counts"> {filteredStocks.length} / 50</span>
      </div>

      <ul className="list">
        {filteredStocks.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="buy"
            onClick={() => generalContext.openBuyWindow(uid)}
          >
            Buy
          </button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="sell"
            onClick={() => generalContext.openSellWindow(uid)}
          >
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};