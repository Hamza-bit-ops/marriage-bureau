const Interest = require('../models/Interest');

async function sendInterest(req, res, next) {
  try {
    const senderId = req.user._id;
    const { receiverId } = req.body;
    if (!receiverId) {
      res.status(400);
      throw new Error('receiverId is required');
    }
    if (String(senderId) === String(receiverId)) {
      res.status(400);
      throw new Error('Cannot send interest to yourself');
    }

    const interest = await Interest.findOneAndUpdate(
      { senderId, receiverId },
      { $setOnInsert: { senderId, receiverId, status: 'pending' } },
      { new: true, upsert: true }
    );

    const io = req.app.get('io');
    io.to(String(receiverId)).emit('interest:new', { senderId: String(senderId) });

    res.status(201).json({ interest });
  } catch (err) {
    next(err);
  }
}

async function respondInterest(req, res, next) {
  try {
    const { interestId, status } = req.body;
    if (!interestId || !status) {
      res.status(400);
      throw new Error('interestId and status are required');
    }
    if (!['accepted', 'rejected'].includes(status)) {
      res.status(400);
      throw new Error('Invalid status');
    }

    const interest = await Interest.findById(interestId);
    if (!interest) {
      res.status(404);
      throw new Error('Interest not found');
    }
    if (String(interest.receiverId) !== String(req.user._id)) {
      res.status(403);
      throw new Error('Forbidden');
    }

    interest.status = status;
    await interest.save();

    const io = req.app.get('io');
    io.to(String(interest.senderId)).emit('interest:response', { interestId: String(interest._id), status });

    res.json({ interest });
  } catch (err) {
    next(err);
  }
}

async function myInterests(req, res, next) {
  try {
    const userId = req.user._id;
    const [sent, received] = await Promise.all([
      Interest.find({ senderId: userId }).sort({ createdAt: -1 }),
      Interest.find({ receiverId: userId }).sort({ createdAt: -1 }),
    ]);
    res.json({ sent, received });
  } catch (err) {
    next(err);
  }
}

module.exports = { sendInterest, respondInterest, myInterests };

