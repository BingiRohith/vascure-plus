const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  address: String,
  products: Array,
  amount: Number,
  paymentId: String,
  status: {
    type: String,
    default: "PAID"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
