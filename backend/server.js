// Run: npm install express mongoose multer dotenv
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const User = require("./models/models");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files (adjust path if your frontend is elsewhere)
app.use(
  express.static(path.join(__dirname, "..", "frontend", "form", "public")),
);

// Default MongoDB URI - includes a database name. Set MONGODB_URI in .env to override.
const MONGODB_URI =
  "mongodb+srv://kal_db_user:nSKQuPJUEHeG0JmG@kal.qugoyn3.mongodb.net/?appName=Kal DB&retryWrites=true&w=majority" ||
  process.env.MONGODB_URI;
  

mongoose.set("strictQuery", false);
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// Multer setup for file uploads
const uploadDir = path.join(__dirname, "uploads");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Serve uploaded files so they are accessible via URL: /uploads/<filename>
app.use("/uploads", express.static(uploadDir));

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// Basic CRUD for User model (JSON)
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`🚀 Server listening on http://localhost:${port}`);
});

// Handle the form POST with file uploads (fields: photo, idPhoto)
app.post(
  "/submit",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "idPhoto", maxCount: 1 },
  ]),
  async (req, res) => {
    // req.body contains text fields; req.files contains uploaded files
    const body = req.body;
    console.log("Form submission:", body, req.files);

    console.log("request recieved")

    // Required fields per the schema
    const required = [
      "fullname",
      "fathername",
      "contact",
      "address",
      "dob",
      "gender",
      "marital",
    ];
    for (const f of required) {
      if (!body[f]) return res.status(400).send(`Missing required field: ${f}`);
    }

    try {
      const userData = {
        fullname: body.fullname,
        fathername: body.fathername,
        contact: body.contact,
        address: body.address,
        dob: body.dob,
        gender: body.gender,
        marital: body.marital,
        nationality: body.nationality || "Nepali",
        // Store URL paths (not filesystem paths) for use in frontend
        photo:
          req.files && req.files.photo
            ? `/uploads/${req.files.photo[0].filename}`
            : undefined,
        idPhoto:
          req.files && req.files.idPhoto
            ? `/uploads/${req.files.idPhoto[0].filename}`
            : undefined,
      };

      const user = await User.create(userData);
      console.log("user-->",user)
      return res
        .status(201)
        .send(`Saved user ${user.fullname} with id ${user._id}`);
    } catch (err) {
      console.error("Error saving user:", err);
      return res.status(400).send(`Save failed: ${err.message}`);
    }
  },
);
