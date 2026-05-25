import Track from '../models/Track.js';

export const adminController = {
  async addTrack(req, res, next) {
    try {
      const { title, artist, album, genre } = req.body;

      if (!title || !artist || !album || !genre) {
        return res
          .status(400)
          .json({ success: false, message: 'All fields are required' });
      }

      const coverUrl = req.file ? `/uploads/covers/${req.file.filename}` : '';

      const track = await Track.create({
        title,
        artist,
        album,
        genre,
        coverUrl,
        createdBy: req.userId,
      });

      return res.json({ success: true, data: track });
    } catch (error) {
      return next(error);
    }
  },
};
