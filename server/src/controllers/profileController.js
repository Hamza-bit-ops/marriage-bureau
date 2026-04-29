const Profile = require('../models/Profile');
const User = require('../models/User');
const { parsePagination } = require('../utils/pagination');

function buildSearchFilter(query) {
  const filter = { approvalStatus: 'Active' };
  const { minAge, maxAge, education, location, religion, occupation, gender } = query;

  if (minAge || maxAge) {
    filter.age = {};
    if (minAge) filter.age.$gte = Number(minAge);
    if (maxAge) filter.age.$lte = Number(maxAge);
  }
  if (education) filter.education = { $regex: String(education), $options: 'i' };
  if (location) filter.location = { $regex: String(location), $options: 'i' };
  if (religion) filter.religion = { $regex: String(religion), $options: 'i' };
  if (occupation) filter.occupation = { $regex: String(occupation), $options: 'i' };
  if (gender) filter.gender = String(gender);

  return filter;
}

async function upsertMyProfile(req, res, next) {
  try {
    const userId = req.user._id;
    const payload = { ...req.body };

    if (typeof payload.preferences === 'string') {
      try {
        payload.preferences = JSON.parse(payload.preferences);
      } catch {
        payload.preferences = {};
      }
    }

    if (req.file) {
      payload.photo = `/uploads/${req.file.filename}`;
    }

    // Keep the ability for users to edit drafts; promote to pending when they "submit"
    if (payload.submit === true || payload.submit === 'true') {
      payload.approvalStatus = 'Pending Approval';
    }
    delete payload.submit;

    const existing = await Profile.findOne({ userId });
    if (existing) {
      Object.assign(existing, payload);
      await existing.save();
      return res.json({ profile: existing });
    }

    const profile = await Profile.create({
      userId,
      ...payload,
      fullName: payload.fullName || req.user.name,
    });
    res.status(201).json({ profile });
  } catch (err) {
    next(err);
  }
}

async function getProfiles(req, res, next) {
  try {
    const { page, limit, skip } = parsePagination(req);

    const filter = req.user?.role === 'admin' ? {} : { approvalStatus: 'Active' };
    const [items, total] = await Promise.all([
      Profile.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).populate('userId', 'name email role status'),
      Profile.countDocuments(filter),
    ]);

    res.json({ items, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
}

async function searchProfiles(req, res, next) {
  try {
    const { page, limit, skip } = parsePagination(req);
    const filter = buildSearchFilter(req.query);

    const [items, total] = await Promise.all([
      Profile.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit),
      Profile.countDocuments(filter),
    ]);

    res.json({ items, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
}

// Basic compatibility logic: score candidates based on matching preference fields + age range fit
async function suggestedMatches(req, res, next) {
  try {
    const myProfile = await Profile.findOne({ userId: req.user._id });
    if (!myProfile) {
      res.status(404);
      throw new Error('Create your profile first');
    }

    const pref = myProfile.preferences || {};
    const filter = { approvalStatus: 'Active', userId: { $ne: req.user._id } };

    if (pref.minAge || pref.maxAge) {
      filter.age = {};
      if (pref.minAge) filter.age.$gte = pref.minAge;
      if (pref.maxAge) filter.age.$lte = pref.maxAge;
    }
    if (pref.religion) filter.religion = { $regex: pref.religion, $options: 'i' };
    if (pref.location) filter.location = { $regex: pref.location, $options: 'i' };
    if (pref.education) filter.education = { $regex: pref.education, $options: 'i' };
    if (pref.occupation) filter.occupation = { $regex: pref.occupation, $options: 'i' };

    const candidates = await Profile.find(filter).limit(60);
    const scored = candidates
      .map((p) => {
        let score = 0;
        if (pref.religion && p.religion?.toLowerCase().includes(pref.religion.toLowerCase())) score += 2;
        if (pref.location && p.location?.toLowerCase().includes(pref.location.toLowerCase())) score += 2;
        if (pref.education && p.education?.toLowerCase().includes(pref.education.toLowerCase())) score += 1;
        if (pref.occupation && p.occupation?.toLowerCase().includes(pref.occupation.toLowerCase())) score += 1;
        if (pref.minAge && p.age >= pref.minAge) score += 1;
        if (pref.maxAge && p.age <= pref.maxAge) score += 1;
        return { score, profile: p };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    res.json({ items: scored });
  } catch (err) {
    next(err);
  }
}

async function updateProfileById(req, res, next) {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      res.status(404);
      throw new Error('Profile not found');
    }

    const isOwner = String(profile.userId) === String(req.user._id);
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      res.status(403);
      throw new Error('Forbidden');
    }

    const payload = { ...req.body };
    if (typeof payload.preferences === 'string') {
      try {
        payload.preferences = JSON.parse(payload.preferences);
      } catch {
        payload.preferences = {};
      }
    }
    if (req.file) payload.photo = `/uploads/${req.file.filename}`;

    Object.assign(profile, payload);
    await profile.save();
    res.json({ profile });
  } catch (err) {
    next(err);
  }
}

async function myProfile(req, res, next) {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) return res.json({ profile: null });
    res.json({ profile });
  } catch (err) {
    next(err);
  }
}

module.exports = { upsertMyProfile, getProfiles, searchProfiles, suggestedMatches, updateProfileById, myProfile };

