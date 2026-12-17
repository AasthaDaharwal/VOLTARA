
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true
    },

    description: {
      type: String,
      required: [true, "Product description is required"]
    },

    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0
    },

    discountPrice: {
      type: Number,
      default: null,
      min: 0,
      validate: {
        validator: function (value) {
          return value === null || value < this.price;
        },
        message: "Discount price must be less than original price"
      }
    },

    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true
    },

    sku: {
      type: String,
      required: [true, "Product SKU is required"],
      unique: true,
      trim: true
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    },

    image: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
