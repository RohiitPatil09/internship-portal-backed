require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const auth = require('./middleware/auth');
const authorize = require('./middleware/authorize');
const Internship = require('./models/Internship');
const upload = require('./middleware/upload'); // NAYA

const app = express();
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads')); // NAYA

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Auth Routes - Login / Register (Ye open rahenge)
app.use('/api/auth', require('./routes/auth'));

// GET - Admin aur User dono dekh sakte hai
app.get('/api/internships', async (req, res) => {
  const data = await Internship.find();
  res.json(data);
});

// POST - Sirf ADMIN add kar sakta hai
app.post('/api/internships', auth, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const newInternship = new Internship({
      title: req.body.title,
      company: req.body.company,
      location: req.body.location,
      duration: req.body.duration,
      stipend: Number(req.body.stipend) || 0,
      description: req.body.description,
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });
    await newInternship.save();
    res.status(201).json({
      message: "Internship Added Successfully",
      data: newInternship
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE - Sirf ADMIN
app.put('/api/internships/:id', auth, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      company: req.body.company,
      location: req.body.location,
      duration: req.body.duration,
      stipend: Number(req.body.stipend) || 0,
      description: req.body.description
    };
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }
    const updated = await Internship.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({ message: "Internship Updated Successfully", data: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Sirf ADMIN delete kar sakta hai
app.delete('/api/internships/:id', auth, authorize('admin'), async (req, res) => {
  try {
    await Internship.findByIdAndDelete(req.params.id);
    res.json({ message: "Internship Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('Internship Portal Backend is Live');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));