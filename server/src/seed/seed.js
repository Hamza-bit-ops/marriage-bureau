const dotenv = require('dotenv');
dotenv.config();

const { connectDb } = require('../config/db');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Interest = require('../models/Interest');
const Message = require('../models/Message');

async function run() {
  await connectDb();

  await Promise.all([User.deleteMany({}), Profile.deleteMany({}), Interest.deleteMany({}), Message.deleteMany({})]);

  const admin = await User.create({
    name: 'Admin',
    email: 'admin@demo.com',
    password: 'Admin@123',
    role: 'admin',
  });

  const demoUsers = await User.insertMany([
    { name: 'Ayesha Khan', email: 'ayesha@demo.com', password: 'User@123', role: 'user' },
    { name: 'Ali Raza', email: 'ali@demo.com', password: 'User@123', role: 'user' },
    { name: 'Fatima Noor', email: 'fatima@demo.com', password: 'User@123', role: 'user' },
    { name: 'Hassan Ahmed', email: 'hassan@demo.com', password: 'User@123', role: 'user' },
  ]);

  const [ayesha, ali, fatima, hassan] = demoUsers;

  await Profile.insertMany([
    {
      userId: ayesha._id,
      fullName: 'Ayesha Khan',
      age: 24,
      gender: 'Female',
      religion: 'Islam',
      location: 'Lahore',
      education: 'BS Computer Science',
      occupation: 'Software Engineer',
      maritalStatus: 'Single',
      familyDetails: 'Small, educated family. Values honesty and respect.',
      preferences: { minAge: 24, maxAge: 30, location: 'Lahore', education: 'BS', occupation: 'Engineer' },
      approvalStatus: 'Active',
    },
    {
      userId: ali._id,
      fullName: 'Ali Raza',
      age: 27,
      gender: 'Male',
      religion: 'Islam',
      location: 'Lahore',
      education: 'MBA',
      occupation: 'Product Manager',
      maritalStatus: 'Single',
      familyDetails: 'Family-oriented. Likes reading and travel.',
      preferences: { minAge: 22, maxAge: 28, location: 'Lahore', education: 'BS', occupation: '' },
      approvalStatus: 'Active',
    },
    {
      userId: fatima._id,
      fullName: 'Fatima Noor',
      age: 23,
      gender: 'Female',
      religion: 'Islam',
      location: 'Karachi',
      education: 'BBA',
      occupation: 'HR Specialist',
      maritalStatus: 'Single',
      familyDetails: 'Supportive family. Prefers mutual understanding.',
      preferences: { minAge: 25, maxAge: 32, location: 'Karachi', education: '', occupation: '' },
      approvalStatus: 'Active',
    },
    {
      userId: hassan._id,
      fullName: 'Hassan Ahmed',
      age: 29,
      gender: 'Male',
      religion: 'Islam',
      location: 'Karachi',
      education: 'BE Electrical',
      occupation: 'Electrical Engineer',
      maritalStatus: 'Single',
      familyDetails: 'Practical, respectful, and career-focused.',
      preferences: { minAge: 22, maxAge: 28, location: 'Karachi', education: 'B', occupation: '' },
      approvalStatus: 'Pending Approval',
    },
  ]);

  const ayeshaToAli = await Interest.create({ senderId: ayesha._id, receiverId: ali._id, status: 'pending' });
  await Interest.create({ senderId: ali._id, receiverId: ayesha._id, status: 'accepted' });

  await Message.insertMany([
    { senderId: ali._id, receiverId: ayesha._id, messageText: 'Hi Ayesha, hope you are doing well.' },
    { senderId: ayesha._id, receiverId: ali._id, messageText: 'Hello Ali! Thank you, I am doing great.' },
  ]);

  // eslint-disable-next-line no-console
  console.log('Seed complete.');
  // eslint-disable-next-line no-console
  console.log('Demo accounts:');
  // eslint-disable-next-line no-console
  console.log('Admin: admin@demo.com / Admin@123');
  // eslint-disable-next-line no-console
  console.log('User: ayesha@demo.com / User@123');
  // eslint-disable-next-line no-console
  console.log('User: ali@demo.com / User@123');
  // eslint-disable-next-line no-console
  console.log('User: fatima@demo.com / User@123');
  // eslint-disable-next-line no-console
  console.log('User: hassan@demo.com / User@123');
}

run().then(() => process.exit(0)).catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

