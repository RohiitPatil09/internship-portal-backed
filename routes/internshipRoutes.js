import express from "express";
import Internship from "../models/Internship.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// CREATE - POST
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const newItem = new Internship({
      title: req.body.title,
      company: req.body.company,
      location: req.body.location,
      duration: req.body.duration,
      stipend: Number(req.body.stipend) || 0,
      description: req.body.description,
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });
    await newItem.save();
    res.json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL - GET
router.get('/', async (req, res) => {
  const data = await Internship.find();
  res.json(data);
});

// UPDATE - PUT
router.put('/:id', async (req, res) => {
  const updated = await Internship.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE - DELETE
router.delete('/:id', async (req, res) => {
  await Internship.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;