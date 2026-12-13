const mongoose = require('mongoose');

const codingSubmissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodingProblem',
      required: true,
      index: true,
    },
    language: {
      type: String,
      enum: ['Java', 'Python', 'C', 'C++'],
      required: [true, 'Programming language is required'],
    },
    sourceCode: {
      type: String,
      required: [true, 'Source code is required'],
    },
    status: {
      type: String,
      enum: ['SAVED', 'SUBMITTED', 'SOLVED'],
      default: 'SUBMITTED',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

codingSubmissionSchema.index({ userId: 1, problemId: 1 });

module.exports = mongoose.model('CodingSubmission', codingSubmissionSchema);
