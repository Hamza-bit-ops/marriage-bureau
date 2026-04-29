const Profile = require('../models/Profile');
const User = require('../models/User');
const Message = require('../models/Message');

async function dashboard(req, res, next) {
  try {
    const [totalUsers, pendingApprovals, activeProfiles, messagesCount] = await Promise.all([
      User.countDocuments({}),
      Profile.countDocuments({ approvalStatus: 'Pending Approval' }),
      Profile.countDocuments({ approvalStatus: 'Active' }),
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
    const { profileId, approvalStatus } = req.body;
    if (!profileId || !approvalStatus) {
      res.status(400);
      throw new Error('profileId and approvalStatus are required');
    }
    if (!['Active', 'Inactive', 'Pending Approval', 'Draft'].includes(approvalStatus)) {
      res.status(400);
      throw new Error('Invalid approvalStatus');
    }

    const profile = await Profile.findById(profileId);
    if (!profile) {
      res.status(404);
      throw new Error('Profile not found');
    }
    profile.approvalStatus = approvalStatus;
    await profile.save();

    res.json({ profile });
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

module.exports = { dashboard, approveProfile, messageActivity };

