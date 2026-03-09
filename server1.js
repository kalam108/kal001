const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// use a real connection string or load from an environment variable
const uri = process.env.MONGO_URI || "mongodb://localhost:27017/mydatabase";

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("Mongo error:", err));

// define a schema for form submissions
const submissionSchema = new mongoose.Schema({
    fullname: String,
    fathername: String,
    contact: String,
    address: String,
    dob: Date,
    gender: String,
    marital: String,
    nationality: String,
    // for simplicity store filenames; you would normally save to GridFS or a cloud store
    photo: String,
    idPhoto: String,
    createdAt: { type: Date, default: Date.now }
});
const Submission = mongoose.model('Submission', submissionSchema);

app.get("/", (req, res) => {
    res.send("Server Working");
});

// endpoint for the HTML form to post to
app.post('/submit', async (req, res) => {
    try {
        const data = req.body;
        // in a real app you would handle file uploads here
        const doc = new Submission(data);
        await doc.save();
        res.send('Data saved successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving data');
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});