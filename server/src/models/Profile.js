const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true, unique: true },
    fullName: { type: String, required: true, trim: true, maxlength: 140 },
    age: { type: Number, required: true, min: 18, max: 80, index: true },
    gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'], index: true },
    religion: { type: String, required: true, trim: true, index: true },
    location: { type: String, required: true, trim: true, index: true },
    education: { type: String, required: true, trim: true, index: true },
    occupation: { type: String, required: true, trim: true, index: true },
    maritalStatus: { type: String, required: true, trim: true, index: true },
    familyDetails: { type: String, default: '' },
    preferences: {
      minAge: { type: Number, default: 18 },
      maxAge: { type: Number, default: 80 },
      religion: { type: String, default: '' },
      location: { type: String, default: '' },
      education: { type: String, default: '' },
      occupation: { type: String, default: '' },
    },
    photo: { type: String, default: '' },
    approvalStatus: {
      type: String,
      enum: ['Draft', 'Pending Approval', 'Active', 'Inactive'],
      default: 'Draft',
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', ProfileSchema);

