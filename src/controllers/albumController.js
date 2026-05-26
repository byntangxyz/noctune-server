import mongoose from 'mongoose';
import Track from '../models/Track.js';
import Album from '../models/Album.js';

export const albumController = {
  async list(req, res, next) {
    try {
      const albums = await Album.find()
        .sort({ createdAt: -1 })
        .populate('tracks')
        .lean();
      res.json({ success: true, data: albums });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { albumId } = req.params;
      const decodedId = decodeURIComponent(albumId);

      if (mongoose.Types.ObjectId.isValid(decodedId)) {
        const album = await Album.findById(decodedId)
          .populate('tracks')
          .lean();
        if (album) {
          return res.json({ success: true, data: album });
        }
      }

      const tracks = await Track.find({ album: decodedId })
        .sort({ createdAt: -1 })
        .lean();

      if (!tracks.length) {
        return res.status(404).json({ success: false, message: 'Album not found' });
      }

      const data = {
        _id: decodedId,
        title: decodedId,
        artist: tracks[0].artist,
        coverUrl: tracks.find(t => t.coverUrl)?.coverUrl || null,
        releaseYear: null,
        tracks,
      };

      return res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },

  async getByName(req, res, next) {
    try {
      const { albumTitle } = req.params;
      const decoded = decodeURIComponent(albumTitle);

      const tracks = await Track.find({ album: decoded })
        .sort({ createdAt: -1 })
        .lean();

      if (!tracks.length) {
        return res.status(404).json({ success: false, message: 'Album not found' });
      }

      const data = {
        title: decoded,
        artist: tracks[0].artist,
        coverUrl: tracks.find(t => t.coverUrl)?.coverUrl || null,
        tracks,
        trackCount: tracks.length,
      };

      return res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
};
