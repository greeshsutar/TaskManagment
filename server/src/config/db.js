require('dotenv').config();
const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://localhost:27017/taskmanager';

const getMongoUri = () => process.env.MONGODB_URI || DEFAULT_URI;

const registerConnectionEvents = () => {
  mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to database: ${mongoose.connection.name}`);
  });

  mongoose.connection.on('error', (err) => {
    console.error('Mongoose runtime error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('Mongoose disconnected from MongoDB');
  });
};

const handleConnectionError = (error) => {
  console.error('MongoDB connection failed');

  if (error.name === 'MongoServerSelectionError') {
    console.error('Unable to reach MongoDB at localhost:27017.');
    console.error('Ensure MongoDB is running and MongoDB Compass can connect.');
  } else if (error.name === 'MongoParseError') {
    console.error('Invalid MongoDB connection string. Check MONGODB_URI in .env');
  } else if (error.name === 'MongoNetworkError') {
    console.error('Network error while connecting to MongoDB:', error.message);
  } else {
    console.error(error.message);
  }

  return error;
};

const connectDB = async () => {
  const uri = getMongoUri();

  if (!process.env.MONGODB_URI) {
    console.warn(`MONGODB_URI not set — using default: ${DEFAULT_URI}`);
  }

  registerConnectionEvents();

  try {
    const connection = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`MongoDB host: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    throw handleConnectionError(error);
  }
};

const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  }
};

process.on('SIGINT', async () => {
  await disconnectDB();
  process.exit(0);
});

module.exports = connectDB;
module.exports.disconnectDB = disconnectDB;
