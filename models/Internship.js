const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  duration: String,
  stipend: Number,
  description: String,
  image: String
});

module.exports = mongoose.model('Internship', internshipSchema);