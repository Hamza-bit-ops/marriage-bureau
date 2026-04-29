const crypto = require('crypto');
const User = require('../models/User');
const { signToken } = require('../utils/jwt');

function sanitizeUser(userDoc) {
  return {
    id: userDoc._id,
    name: userDoc.name,
    email: userDoc.email,
    role: userDoc.role,
    status: userDoc.status,
    createdAt: userDoc.createdAt,
  };
}

async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Name, email, and password are required');
    }

    const existing = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (existing) {
      res.status(409);
      throw new Error('Email already registered');
    }

    // Only allow creating admin from API when explicitly enabled (safety)
    const desiredRole = role === 'admin' && process.env.ALLOW_ADMIN_REGISTER === 'true' ? 'admin' : 'user';

    const user = await User.create({
      name: String(name).trim(),
      email: String(email).toLowerCase().trim(),
      password: String(password),
      role: desiredRole,
    });

    const token = signToken(user);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+password');
    if (!user) {
      res.status(401);
      throw new Error('Invalid credentials');
    }

    if (user.status !== 'active') {
      res.status(403);
      throw new Error('Account is not active');
    }

    const ok = await user.comparePassword(String(password));
    if (!ok) {
      res.status(401);
      throw new Error('Invalid credentials');
    }

    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
}

// Mock email implementation: generates a code and logs it server-side.
async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400);
      throw new Error('Email is required');
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select(
      '+resetCode +resetCodeExpiresAt'
    );
    if (!user) {
      // Avoid account enumeration
      return res.json({ ok: true });
    }

    const code = crypto.randomInt(100000, 999999).toString();
    user.resetCode = code;
    user.resetCodeExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    // eslint-disable-next-line no-console
    console.log(`[MOCK EMAIL] Password reset code for ${user.email}: ${code}`);

    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function resetPassword(req, res, next) {
  try {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword) {
      res.status(400);
      throw new Error('Email, code, and newPassword are required');
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select(
      '+resetCode +resetCodeExpiresAt +password'
    );
    if (!user || !user.resetCode || !user.resetCodeExpiresAt) {
      res.status(400);
      throw new Error('Invalid reset request');
    }

    const expired = user.resetCodeExpiresAt.getTime() < Date.now();
    if (expired || String(user.resetCode) !== String(code)) {
      res.status(400);
      throw new Error('Invalid or expired code');
    }

    user.password = String(newPassword);
    user.resetCode = null;
    user.resetCodeExpiresAt = null;
    await user.save();

    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function me(req, res) {
  res.json({ user: sanitizeUser(req.user) });
}

module.exports = { register, login, forgotPassword, resetPassword, me };

