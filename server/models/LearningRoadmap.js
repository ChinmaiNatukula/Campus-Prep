const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema(
  {
    stage: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    topics: {
      type: [String],
      default: [],
    },
    targetDate: {
      type: Date,
    },
    weeklyGoal: {
      type: String,
      default: '',
    },
  },
  { _id: false }
);

const learningRoadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    careerGoal: {
      type: String,
      required: [true, 'Career goal is required'],
      enum: [
        'Java Developer',
        'MERN Stack Developer',
        'Frontend Developer',
        'Backend Developer',
        'Python Developer',
        'Data Analyst',
      ],
    },
    milestones: [milestoneSchema],
    completedTopics: {
      type: [String],
      default: [],
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('LearningRoadmap', learningRoadmapSchema);
