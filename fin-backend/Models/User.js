const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // userid: {
    //   type: String,
    //   required: [true, "User ID is required"],
    //   unique: true,
    //   trim: true,
    //   minlength: 3,
    //   maxlength: 30,
    // },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: true,
      validate: {
        validator: function (v) {
          return /^[6-9]\d{9}$/.test(v);
        },
        message: "Enter valid 10-digit mobile number",
      },
      unique: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    state: String,
    city: String,
    pinCode: {
      type: String,
      validate: {
        validator: function (v) {
          return /^\d{6}$/.test(v);
        },
        message: "Pincode must be 6 digits",
      },
    },
    country: String,
    gstDetails: String,
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    terms: {
      type: Boolean,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    orderId: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
