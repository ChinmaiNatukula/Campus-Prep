const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Company name is required'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Company description is required'],
      trim: true,
    },
    eligibility: {
      type: String,
      default: '',
    },
    recruitmentStages: {
      type: [String],
      default: [],
    },
    preparationTopics: {
      aptitude: { type: [String], default: [] },
      technical: { type: [String], default: [] },
      coding: { type: [String], default: [] },
      hr: { type: [String], default: [] },
    },
    logo: {
      type: String,
      default: '',
    },
    isSampleInfo: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Company', companySchema);
