const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a skill name'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['Frontend', 'Backend', 'Database', 'DevOps', 'Tools', 'Other']
  },
  percentage: {
    type: Number,
    required: [true, 'Please provide a percentage'],
    min: [0, 'Percentage cannot be less than 0'],
    max: [100, 'Percentage cannot exceed 100']
  },
  icon: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: '#6366f1'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Skill', skillSchema);
