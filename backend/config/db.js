const mongoose = require('mongoose');

const connectDB = async (req ,res) => {
    try {
      const conn = await mongoose.connect(process.env.MONGO_URL);
      console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);  
    } catch (error) {
      console.error(`Error connecting to MongoDB: ${error.message}`.red);
      process.exit(1);
    }};

    mongoose.connection.on('connected', () => {
      console.log('Mongoose connected to MongoDB');
    });

    mongoose.connection.on('error', (err) => {
      console.error(`Mongoose connection error: ${err}`);
    }); 
    module.exports = connectDB;