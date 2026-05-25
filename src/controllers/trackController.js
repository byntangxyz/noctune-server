import Track from '../models/Track.js';

export const trackController = {
  async list(req, res, next) {
    try {
      const tracks = await Track.find().sort({ createdAt: -1 }).lean();
      res.json({ success: true, data: tracks });
    } catch (error) {
      next(error);
    }
  },
};
