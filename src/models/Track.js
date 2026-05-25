import mongoose from 'mongoose';

const trackSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    artist: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    album: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    genre: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    coverUrl: {
      type: String,
      trim: true,
      required: true,
    },
    audioUrl: {
      type: String,
      trim: true,
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Track', trackSchema);
