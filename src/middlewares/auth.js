import jwt from 'jsonwebtoken';

const accessCookieName = 'noctune_access';

const getToken = (req) => req.cookies?.[accessCookieName];

export const auth = (req, res, next) => {
  const token = getToken(req);

  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId =
      typeof decoded === 'object' && decoded !== null && 'sub' in decoded
        ? decoded.sub
        : null;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    req.userId = userId;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
};

export const optionalAuth = (req, res, next) => {
  const token = getToken(req);

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId =
      typeof decoded === 'object' && decoded !== null && 'sub' in decoded
        ? decoded.sub
        : null;

    if (userId) {
      req.userId = userId;
    }

    return next();
  } catch (error) {
    return next();
  }
};
