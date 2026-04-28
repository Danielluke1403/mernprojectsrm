import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    tags: {
      type: [String],   // multiple tags
      default: [],
    },

    fileUrl: {
      type: String,     // path to uploaded PDF
      required: true,
    },

    fileName: {
      type: String,     // original file name (optional but useful)
    },

    fileSize: {
      type: Number,     // in bytes (optional)
    },

    // optional (add later when you implement auth)
    userId: {
      type: String,
    },
  },
  {
    timestamps: true,   // adds createdAt & updatedAt automatically
  }
);
noteSchema.index({ tags: 1 });

export const Note = mongoose.model("Note", noteSchema);