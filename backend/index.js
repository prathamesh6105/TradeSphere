require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const axios = require("axios");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { Signup, Login } = require("./Controllers/AuthController");
const { userVerification } = require("./Middlewares/AuthMiddleware");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(
  cors({
    origin: function (origin, callback) {
      if (
        !origin ||
        origin.startsWith("http://localhost:") ||
        origin.endsWith(".vercel.app")
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(bodyParser.json());

// Helper: Cookie se logged-in user nikalna
const getLoggedInUser = async (req) => {
  const token = req.cookies.token;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    return await UserModel.findById(decoded.id);
  } catch (err) {
    return null;
  }
};

// In-memory cache for Live Stocks
let cachedStocks = null;
let lastFetchTime = 0;
const CACHE_DURATION = 60 * 1000;

app.get("/liveStocks", async (req, res) => {
  const now = Date.now();
  if (cachedStocks && now - lastFetchTime < CACHE_DURATION) {
    return res.json(cachedStocks);
  }

  const myStocks = [
    { name: "YESBANK", symbol: "YESBANK.NS", fallbackPrice: 24.5 },
    { name: "SUZLON", symbol: "SUZLON.NS", fallbackPrice: 68.2 },
    { name: "ONGC", symbol: "ONGC.NS", fallbackPrice: 116.8 },
    { name: "KPITTECH", symbol: "KPITTECH.NS", fallbackPrice: 266.45 },
    { name: "QUICKHEAL", symbol: "QUICKHEAL.NS", fallbackPrice: 308.55 },
    { name: "WIPRO", symbol: "WIPRO.NS", fallbackPrice: 577.75 },
    { name: "INFY", symbol: "INFY.NS", fallbackPrice: 1555.45 },
    { name: "RELIANCE", symbol: "RELIANCE.NS", fallbackPrice: 2112.4 },
    { name: "TCS", symbol: "TCS.NS", fallbackPrice: 3194.8 },
  ];

  try {
    const results = await Promise.all(
      myStocks.map(async (item) => {
        try {
          const url = `https://query1.finance.yahoo.com/v8/finance/chart/${item.symbol}?interval=1d&range=1d`;
          const response = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" },
          });
          const meta = response.data.chart.result[0].meta;
          const currentPrice = meta.regularMarketPrice;
          const prevClose = meta.chartPreviousClose;
          const diff = currentPrice - prevClose;
          const pct = ((diff / prevClose) * 100).toFixed(2);

          return {
            name: item.name,
            price: Number(currentPrice.toFixed(2)),
            percent: `${diff >= 0 ? "+" : ""}${pct}%`,
            isDown: diff < 0,
          };
        } catch (err) {
          return {
            name: item.name,
            price: item.fallbackPrice,
            percent: "+0.45%",
            isDown: false,
          };
        }
      })
    );

    cachedStocks = results;
    lastFetchTime = now;
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch live stock prices" });
  }
});

// Get Logged-In User's Wallet Balance & Transactions
app.get("/userFunds", async (req, res) => {
  const user = await getLoggedInUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  res.json({
    success: true,
    balance: user.balance ?? 0,
    usedMargin: user.usedMargin ?? 0,
    transactions: (user.transactions || []).slice().reverse(),
  });
});

// Add Funds
app.post("/addFunds", async (req, res) => {
  const user = await getLoggedInUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  const amount = Number(req.body.amount);
  if (!amount || amount <= 0) {
    return res.json({ success: false, message: "Enter a valid amount" });
  }

  user.balance = Number(((user.balance || 0) + amount).toFixed(2));
  user.transactions.push({
    type: "DEPOSIT",
    amount: amount,
    description: "Added funds via UPI",
  });
  await user.save();

  res.json({
    success: true,
    message: `₹${amount} added successfully!`,
    balance: user.balance,
    transactions: user.transactions.slice().reverse(),
  });
});

// Withdraw Funds
app.post("/withdrawFunds", async (req, res) => {
  const user = await getLoggedInUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  const amount = Number(req.body.amount);
  if (!amount || amount <= 0) {
    return res.json({ success: false, message: "Enter a valid amount" });
  }
  if (amount > (user.balance || 0)) {
    return res.json({
      success: false,
      message: `Insufficient balance! Available: ₹${(user.balance || 0).toFixed(2)}`,
    });
  }

  user.balance = Number((user.balance - amount).toFixed(2));
  user.transactions.push({
    type: "WITHDRAW",
    amount: amount,
    description: "Withdrawn to Bank Account",
  });
  await user.save();

  res.json({
    success: true,
    message: `₹${amount} withdrawn successfully!`,
    balance: user.balance,
    transactions: user.transactions.slice().reverse(),
  });
});

// User-Specific Holdings (New user ke liye empty array [] return karega)
app.get("/allHoldings", async (req, res) => {
  const user = await getLoggedInUser(req);
  if (!user) return res.json([]);

  const userHoldings = await HoldingsModel.find({ userId: user._id });
  res.json(userHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

// User-Specific Orders
app.get("/allOrders", async (req, res) => {
  const user = await getLoggedInUser(req);
  if (!user) return res.json([]);

  const userOrders = await OrdersModel.find({ userId: user._id }).sort({
    _id: -1,
  });
  res.json(userOrders);
});

// Buy / Sell Order -> Updates Wallet + User's Holdings + User's Orders
app.post("/newOrder", async (req, res) => {
  const user = await getLoggedInUser(req);
  if (!user) {
    return res
      .status(401)
      .json({ success: false, message: "Please login first" });
  }

  const name = req.body.name;
  const qty = Number(req.body.qty);
  const price = Number(req.body.price);
  const mode = req.body.mode;
  const totalAmount = Number((qty * price).toFixed(2));

  if (qty <= 0 || price <= 0 || totalAmount <= 0) {
    return res.json({
      success: false,
      message: "Please enter a valid quantity and price",
    });
  }

  if (mode === "BUY") {
    if ((user.balance || 0) < totalAmount) {
      return res.json({
        success: false,
        message: `Insufficient funds! Need ₹${totalAmount}, Available ₹${(
          user.balance || 0
        ).toFixed(2)}. Please Add Funds.`,
      });
    }

    // 1. Wallet se paisa deduct karein
    user.balance = Number((user.balance - totalAmount).toFixed(2));
    user.usedMargin = Number(((user.usedMargin || 0) + totalAmount).toFixed(2));
    user.transactions.push({
      type: "BUY",
      amount: totalAmount,
      description: `Bought ${qty} qty of ${name} @ ₹${price}`,
    });
    await user.save();

    // 2. User ki Holdings mein add ya average update karein
    const existingHolding = await HoldingsModel.findOne({
      userId: user._id,
      name: name,
    });

    if (existingHolding) {
      const newQty = existingHolding.qty + qty;
      const newAvg =
        (existingHolding.avg * existingHolding.qty + price * qty) / newQty;
      existingHolding.qty = newQty;
      existingHolding.avg = Number(newAvg.toFixed(2));
      existingHolding.price = price;
      existingHolding.net = "+0.00%";
      existingHolding.day = "+0.00%";
      await existingHolding.save();
    } else {
      await HoldingsModel.create({
        userId: user._id,
        name: name,
        qty: qty,
        avg: price,
        price: price,
        net: "+0.00%",
        day: "+0.00%",
      });
    }
  } else if (mode === "SELL") {
    // 1. Check karein ki user ke paas itne shares Holdings mein hain ya nahi
    const existingHolding = await HoldingsModel.findOne({
      userId: user._id,
      name: name,
    });

    if (!existingHolding || existingHolding.qty < qty) {
      const availableQty = existingHolding ? existingHolding.qty : 0;
      return res.json({
        success: false,
        message: `Insufficient holdings! You only own ${availableQty} qty of ${name}.`,
      });
    }

    // 2. Holdings mein se qty kam karein (0 hone par delete karein)
    const remainingQty = existingHolding.qty - qty;
    if (remainingQty === 0) {
      await HoldingsModel.deleteOne({ _id: existingHolding._id });
    } else {
      existingHolding.qty = remainingQty;
      existingHolding.price = price;
      await existingHolding.save();
    }

    // 3. Wallet mein paisa credit karein
    user.balance = Number(((user.balance || 0) + totalAmount).toFixed(2));
    user.usedMargin = Math.max(
      0,
      Number(((user.usedMargin || 0) - existingHolding.avg * qty).toFixed(2))
    );
    user.transactions.push({
      type: "SELL",
      amount: totalAmount,
      description: `Sold ${qty} qty of ${name} @ ₹${price}`,
    });
    await user.save();
  }

  // 4. Order history save karein
  await OrdersModel.create({
    userId: user._id,
    name,
    qty,
    price,
    mode,
  });

  res.json({
    success: true,
    message: `${mode} order placed successfully!`,
    balance: user.balance,
  });
});

app.post("/signup", Signup);
app.post("/login", Login);
app.post("/", userVerification);

app.listen(PORT, () => {
  console.log("App started!");
  mongoose
    .connect(uri)
    .then(() => console.log("DB started!"))
    .catch((err) => console.error("DB Error:", err.message));
});