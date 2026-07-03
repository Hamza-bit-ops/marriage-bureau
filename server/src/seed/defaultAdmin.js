const User = require('../models/User');

async function ensureDefaultAdmin() {
  const existing = await User.findOne({ role: 'admin' });
  if (existing) return;

  const admin = await User.create({
    name: 'System Admin',
    email: 'admin@gmail.com',
    password: '123456',
    role: 'admin',
  });

  // eslint-disable-next-line no-console
  console.log('[DEFAULT ADMIN CREATED]');
  // eslint-disable-next-line no-console
  console.log(`email: ${admin.email}`);
  // eslint-disable-next-line no-console
  console.log('password: 123456');
}

module.exports = { ensureDefaultAdmin };
