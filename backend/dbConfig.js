const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Is command se local MongoDB connect ho jayega aur "todoDB" naam ka database ban jayega
    const conn = await mongoose.connect('mongodb://localhost:27017/todoDB');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1); 
  }
};

module.exports = connectDB;
