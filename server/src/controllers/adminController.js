const Profile = require('../models/Profile');
const User = require('../models/User');
const Message = require('../models/Message');

async function dashboard(req, res, next) {
  try {
    const [totalUsers, pendingApprovals, activeProfiles, messagesCount] = await Promise.all([
      User.countDocuments({}),
      Profile.countDocuments({ approvalStatus: 'pending' }),
      Profile.countDocuments({ approvalStatus: 'active' }),
      Message.countDocuments({}),
    ]);

    res.json({
      stats: {
        totalUsers,
        pendingApprovals,
        activeProfiles,
        messagesCount,
        reportedUsers: 0,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function approveProfile(req, res, next) {
  try {
    const { status } = req.body;
    const profileId = req.params.id;
    if (!profileId || !status) {
      res.status(400);
      throw new Error('profile id and status are required');
    }
    if (!['active', 'rejected'].includes(status)) {
      res.status(400);
      throw new Error('Invalid status');
    }

    const profile = await Profile.findById(profileId);
    if (!profile) {
      res.status(404);
      throw new Error('Profile not found');
    }
    profile.approvalStatus = status;
    await profile.save();

    res.json({ profile });
  } catch (err) {
    next(err);
  }
}

async function listProfiles(req, res, next) {
  try {
    const status = req.query.status ? String(req.query.status) : 'pending';
    const filter = ['pending', 'active', 'rejected', 'draft'].includes(status) ? { approvalStatus: status } : {};
    const items = await Profile.find(filter)
      .sort({ updatedAt: -1 })
      .populate('userId', 'name email');
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

async function messageActivity(req, res, next) {
  try {
    const items = await Message.aggregate([
      {
        $group: {
          _id: {
            senderId: '$senderId',
            receiverId: '$receiverId',
          },
          lastTimestamp: { $max: '$timestamp' },
          count: { $sum: 1 },
        },
      },
      { $sort: { lastTimestamp: -1 } },
      { $limit: 50 },
    ]);
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

module.exports = { dashboard, approveProfile, messageActivity, listProfiles };

