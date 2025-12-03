const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema(
  {
    product: {
      type: String,
      required: [true, "Enter a product"]
    },
    quantity: {
      type: Number,
      required: true,
      default: 0
    },
    price: {
      type: Number,
      required: true,
      default: 0
    }
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", ProductSchema);

module.exports = Product;