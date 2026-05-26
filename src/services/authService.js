import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const accessTokenTtl = process.env.JWT_EXPIRES_IN || '15m';
const refreshTokenTtl = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

const createError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const durationToMs = (value, fallbackMs) => {
  if (!value) {
    return fallbackMs;
  }

  const match = /^([0-9]+)([smhd])$/.exec(value);
  if (!match) {
    return fallbackMs;
  }

  const amount = Number(match[1]);
  const unit = match[2];
  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return amount * (multipliers[unit] || 1000);
};

const ensureSecrets = () => {
  if (!process.env.JWT_SECRET || !process.env.JWT_REFRESH_SECRET) {
    throw createError(500, 'JWT secrets are not configured');
  }
};

const normalize = (value) => value.trim().toLowerCase();

const buildTokens = (userId) => {
  ensureSecrets();

  const accessToken = jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: accessTokenTtl,
  });
  const refreshToken = jwt.sign(
    { sub: userId },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: refreshTokenTtl,
    }
  );

  return {
    accessToken,
    refreshToken,
    accessMaxAge: durationToMs(accessTokenTtl, 15 * 60 * 1000),
    refreshMaxAge: durationToMs(refreshTokenTtl, 7 * 24 * 60 * 60 * 1000),
  };
};

const getPublicUser = async (userId) => {
  if (!userId) {
    return null;
  }

  return User.findById(userId).select('-passwordHash').lean();
};

export const registerUser = async ({ name, username, email, password }) => {
  if (!username || !email || !password) {
    throw createError(400, 'Username, email, and password are required');
  }

  const normalizedUsername = normalize(username);
  const normalizedEmail = normalize(email);

  const existing = await User.findOne({
    $or: [{ username: normalizedUsername }, { email: normalizedEmail }],
  }).lean();

  if (existing) {
    throw createError(409, 'Username or email already in use');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const createdUser = await User.create({
    name: name?.trim() || normalizedUsername,
    username: normalizedUsername,
    email: normalizedEmail,
    passwordHash,
  });

  const user = await getPublicUser(createdUser._id);

  return {
    user,
    tokens: buildTokens(createdUser._id.toString()),
  };
};

export const loginUser = async ({ identifier, password }) => {
  if (!identifier || !password) {
    throw createError(400, 'Identifier and password are required');
  }

  const normalizedIdentifier = normalize(identifier);
  const user = await User.findOne({
    $or: [{ email: normalizedIdentifier }, { username: normalizedIdentifier }],
  }).select('+passwordHash');

  if (!user) {
    throw createError(401, 'Invalid credentials');
  }

  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    throw createError(401, 'Invalid credentials');
  }

  const publicUser = await getPublicUser(user._id);

  return {
    user: publicUser,
    tokens: buildTokens(user._id.toString()),
  };
};

export const refreshSession = async (refreshToken) => {
  if (!refreshToken) {
    throw createError(401, 'Refresh token missing');
  }

  ensureSecrets();

  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    throw createError(401, 'Invalid refresh token');
  }

  const userId =
    typeof decoded === 'object' && decoded !== null && 'sub' in decoded
      ? decoded.sub
      : null;

  const user = await getPublicUser(userId);
  if (!user) {
    throw createError(401, 'User not found');
  }

  return {
    user,
    tokens: buildTokens(userId.toString()),
  };
};

export const getSessionUser = async (userId) => {
  const user = await getPublicUser(userId);
  if (!user) {
    throw createError(401, 'User not found');
  }

  return user;
};

export const updateProfile = async (userId, { name, username, email, avatarUrl }) => {
  const updateFields = {};
  if (name !== undefined) updateFields.name = name.trim();
  if (username !== undefined) updateFields.username = username.trim().toLowerCase();
  if (email !== undefined) updateFields.email = email.trim().toLowerCase();
  if (avatarUrl !== undefined) updateFields.avatarUrl = avatarUrl;

  if (updateFields.username || updateFields.email) {
    const existing = await User.findOne({
      _id: { $ne: userId },
      $or: [
        ...(updateFields.username ? [{ username: updateFields.username }] : []),
        ...(updateFields.email ? [{ email: updateFields.email }] : []),
      ],
    }).lean();

    if (existing) {
      throw createError(409, 'Username or email already in use');
    }
  }

  await User.updateOne({ _id: userId }, { $set: updateFields });
  const user = await getPublicUser(userId);

  return user;
};
