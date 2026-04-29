const mongoose = require('mongoose');

async function connectDb() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI is missing in environment');

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
}

module.exports = { connectDb };

