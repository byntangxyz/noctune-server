import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const normalize = (value) => value.trim().toLowerCase();

export const ensureAdminUser = async () => {
  const username = process.env.ADMIN_USERNAME;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !email || !password) {
    return;
  }

  const normalizedUsername = normalize(username);
  const normalizedEmail = normalize(email);

  const existing = await User.findOne({
    $or: [{ username: normalizedUsername }, { email: normalizedEmail }],
  }).lean();

  if (existing) {
    if (existing.role !== 'admin') {
      await User.updateOne({ _id: existing._id }, { role: 'admin' });
    }
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({
    name: 'Admin',
    username: normalizedUsername,
    email: normalizedEmail,
    passwordHash,
    role: 'admin',
  });
};
