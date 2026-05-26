import mongoose from 'mongoose';

const albumSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  artist: { type: String, required: true, trim: true, maxlength: 120 },
  coverUrl: { type: String, trim: true },
  releaseYear: { type: Number },
  genre: { type: String, trim: true, maxlength: 60 },
  tracks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Track' }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('Album', albumSchema);
