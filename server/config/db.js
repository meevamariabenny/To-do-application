const mongoose = require('mongoose');

/**
 * Connect to MongoDB using the MONGO_URI environment variable.
 * Exits with a clear, credential-safe error message if the connection fails.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || !mongoUri.trim()) {
    console.error(
      'MongoDB connection error: MONGO_URI is not set in server/.env. ' +
        'Copy server/.env.example to server/.env and configure MONGO_URI.'
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.error(
      'Troubleshooting: Ensure your local MongoDB service is running (e.g., mongodb://127.0.0.1:27017/todo_app) ' +
        'or verify your MongoDB Atlas connection string and IP allowlist in server/.env.'
    );
    process.exit(1);
  }
};

module.exports = connectDB;
