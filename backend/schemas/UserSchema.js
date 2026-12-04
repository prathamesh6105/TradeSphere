const { Schema } = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new Schema({
  email: {
    type: String,
    required: [true, "Your email address is required"],
    unique: true,
  },
  username: {
    type: String,
    required: [true, "Your username is required"],
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  balance: {
    type: Number,
    default: 500, // Signup par ₹500 bonus
  },
  usedMargin: {
    type: Number,
    default: 0,
  },
  transactions: [
    {
      type: { type: String }, // "BONUS", "DEPOSIT", "WITHDRAW", "BUY", "SELL"
      amount: Number,
      description: String,
      date: { type: Date, default: Date.now },
    },
  ],
  createdAt: {
    type: Date,
    default: new Date(),
  },
});

UserSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});

module.exports = { UserSchema };