const User = require("../models/User");

// GET all users
module.exports.getUser = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// CREATE user (from form)
module.exports.createUser = async (req, res) => {
  try {
    const {
      fullname,
      fathername,
      contact,
      address,
      dob,
      gender,
      marital,
      nationality,
    } = req.body;

    const newUser = new User({
      fullname,
      fathername,
      contact,
      address,
      dob,
      gender,
      marital,
      nationality,
      photo: req.files?.photo?.[0]?.filename || "",
      idPhoto: req.files?.idPhoto?.[0]?.filename || "",
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully ✅",
      data: newUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create user ❌",
    });
  }
};
