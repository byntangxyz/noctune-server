import {
  getSessionUser,
  loginUser,
  refreshSession,
  registerUser,
  updateProfile,
} from '../services/authService.js';

const accessCookieName = 'noctune_access';
const refreshCookieName = 'noctune_refresh';

const getCookieOptions = () => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
});

const setAuthCookies = (res, tokens) => {
  const options = getCookieOptions();

  res.cookie(accessCookieName, tokens.accessToken, {
    ...options,
    maxAge: tokens.accessMaxAge,
  });
  res.cookie(refreshCookieName, tokens.refreshToken, {
    ...options,
    maxAge: tokens.refreshMaxAge,
  });
};

const clearAuthCookies = (res) => {
  const options = getCookieOptions();

  res.clearCookie(accessCookieName, options);
  res.clearCookie(refreshCookieName, options);
};

export const authController = {
  async register(req, res, next) {
    try {
      const { name, username, email, password } = req.body;
      const { user, tokens } = await registerUser({
        name,
        username,
        email,
        password,
      });

      setAuthCookies(res, tokens);

      res.json({ success: true, data: { user } });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { identifier, password } = req.body;
      const { user, tokens } = await loginUser({ identifier, password });

      setAuthCookies(res, tokens);

      res.json({ success: true, data: { user } });
    } catch (error) {
      next(error);
    }
  },

  async refresh(req, res, next) {
    try {
      const refreshToken = req.cookies?.[refreshCookieName];
      const { user, tokens } = await refreshSession(refreshToken);

      setAuthCookies(res, tokens);

      res.json({ success: true, data: { user } });
    } catch (error) {
      next(error);
    }
  },

  async me(req, res, next) {
    try {
      const user = await getSessionUser(req.userId);
      res.json({ success: true, data: { user } });
    } catch (error) {
      next(error);
    }
  },

  async logout(req, res) {
    clearAuthCookies(res);
    res.json({ success: true, data: { message: 'Logged out' } });
  },

  async updateProfile(req, res, next) {
    try {
      const { name, username, email } = req.body;
      const avatarFile = req.file;
      const avatarUrl = avatarFile
        ? `/uploads/avatars/${avatarFile.filename}`
        : undefined;

      const user = await updateProfile(req.userId, {
        name,
        username,
        email,
        avatarUrl,
      });

      return res.json({ success: true, data: { user } });
    } catch (error) {
      next(error);
    }
  },
};
