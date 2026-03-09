const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// database connection
// connect to MongoDB Atlas using provided connection string or fallback to localhost
const atlasUri = process.env.MONGO_URI ||
  'mongodb+srv://sky240287_db_user:xpctxeRchGmxXKkk@cluster0.8c304ha.mongodb.net/?appName=Cluster0';
mongoose.connect(atlasUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected')).catch(err => console.error('Mongo error:', err));

// submission schema matching form1.html fields
const submissionSchema = new mongoose.Schema({
    fullname: String,
    fathername: String,
    contact: String,
    address: String,
    dob: Date,
    gender: String,
    marital: String,
    nationality: String,
    photo: String,
    idPhoto: String,
    createdAt: { type: Date, default: Date.now }
});
const Submission = mongoose.model('Submission', submissionSchema);

// file upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

app.post('/submit', upload.fields([{ name: 'photo' }, { name: 'idPhoto' }]), async (req, res) => {
    try {
        const data = {
            fullname: req.body.fullname,
            fathername: req.body.fathername,
            contact: req.body.contact,
            address: req.body.address,
            dob: req.body.dob,
            gender: req.body.gender,
            marital: req.body.marital,
            nationality: req.body.nationality,
            photo: req.files.photo?.[0]?.filename,
            idPhoto: req.files.idPhoto?.[0]?.filename
        };
        await new Submission(data).save();
        console.log('received', data);
        res.send('Data saved successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving data');
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});