const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema(
  {
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    messageText: { type: String, required: true, trim: true, maxlength: 4000 },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

MessageSchema.index({ senderId: 1, receiverId: 1, timestamp: -1 });

module.exports = mongoose.model('Message', MessageSchema);

