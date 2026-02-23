const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide an achievement title'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  icon: {
    type: String,
    default: '🏆'
  },
  year: {
    type: Number,
    required: [true, 'Please provide a year']
  },
  category: {
    type: String,
    enum: ['Award', 'Certification', 'Milestone', 'Recognition', 'Other'],
    default: 'Award'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Achievement', achievementSchema);
