const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  notes: { type: String },
  due: { type: Date },
  estimateMinutes: { type: Number, default: 0 },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'low' },
  tags: { type: [String], default: [] },
  status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
