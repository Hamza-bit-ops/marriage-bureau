const Message = require('../models/Message');

async function sendMessage(req, res, next) {
  try {
    const senderId = req.user._id;
    const { receiverId, messageText } = req.body;
    if (!receiverId || !messageText) {
      res.status(400);
      throw new Error('receiverId and messageText are required');
    }
    if (String(senderId) === String(receiverId)) {
      res.status(400);
      throw new Error('Cannot message yourself');
    }

    const msg = await Message.create({
      senderId,
      receiverId,
      messageText: String(messageText).trim(),
      timestamp: new Date(),
    });

    const io = req.app.get('io');
    io.to(String(receiverId)).emit('message:new', { senderId: String(senderId) });

    res.status(201).json({ message: msg });
  } catch (err) {
    next(err);
  }
}

async function getMessages(req, res, next) {
  try {
    const otherUserId = req.params.userId;
    const userId = req.user._id;

    const items = await Message.find({
      $or: [
        { senderId: userId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: userId },
      ],
    })
      .sort({ timestamp: 1 })
      .limit(500);

    res.json({ items });
  } catch (err) {
    next(err);
  }
}

async function getConversations(req, res, next) {
  try {
    const userId = req.user._id;
    const pipeline = [
      {
        $match: {
          $or: [{ senderId: userId }, { receiverId: userId }],
        },
      },
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: {
            $cond: [{ $eq: ['$senderId', userId] }, '$receiverId', '$senderId'],
          },
          lastMessage: { $first: '$messageText' },
          lastTimestamp: { $first: '$timestamp' },
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ];
    const items = await Message.aggregate(pipeline);
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

module.exports = { sendMessage, getMessages, getConversations };

