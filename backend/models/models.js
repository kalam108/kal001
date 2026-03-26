const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: { type: String, required: true },
    fathername: { type: String, required: true },

    contact: {
      type: String,
      required: true,
      match: [/^(97|98)\d{8}$/, "Enter valid Nepali phone number"],
    },

    address: { type: String, required: true },

    dob: { type: Date, required: true },

    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },

    marital: {
      type: String,
      enum: ["Married", "Unmarried"],
      required: true,
    },

    nationality: { type: String, default: "Nepali" },

    photo: { type: String, required: true }, // file path
    idPhoto: { type: String, required: true }, // file path
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
