import Track from '../models/Track.js';
import User from '../models/User.js';

export const trackController = {
  async byIds(req, res, next) {
    try {
      const { ids } = req.body;
      if (!Array.isArray(ids) || !ids.length) {
        return res.json({ success: true, data: [] });
      }
      const tracks = await Track.find({ _id: { $in: ids } }).lean();
      return res.json({ success: true, data: tracks });
    } catch (error) {
      next(error);
    }
  },

  async list(req, res, next) {
    try {
      const tracks = await Track.find().sort({ createdAt: -1 }).lean();
      res.json({ success: true, data: tracks });
    } catch (error) {
      next(error);
    }
  },

  async listLiked(req, res, next) {
    try {
      const user = await User.findById(req.userId)
        .select('likedTracks')
        .populate('likedTracks')
        .lean();

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: 'User not found' });
      }

      return res.json({ success: true, data: user.likedTracks || [] });
    } catch (error) {
      next(error);
    }
  },

  async like(req, res, next) {
    try {
      const { trackId } = req.params;

      const exists = await Track.exists({ _id: trackId });
      if (!exists) {
        return res
          .status(404)
          .json({ success: false, message: 'Track not found' });
      }

      const user = await User.findByIdAndUpdate(
        req.userId,
        { $addToSet: { likedTracks: trackId } },
        { new: true }
      )
        .select('likedTracks')
        .lean();

      return res.json({
        success: true,
        data: { liked: true, likedTracks: user?.likedTracks ?? [] },
      });
    } catch (error) {
      next(error);
    }
  },

  async unlike(req, res, next) {
    try {
      const { trackId } = req.params;

      const user = await User.findByIdAndUpdate(
        req.userId,
        { $pull: { likedTracks: trackId } },
        { new: true }
      )
        .select('likedTracks')
        .lean();

      return res.json({
        success: true,
        data: { liked: false, likedTracks: user?.likedTracks ?? [] },
      });
    } catch (error) {
      next(error);
    }
  },
};
