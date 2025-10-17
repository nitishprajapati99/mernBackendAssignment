const mongoose = require('mongoose');
const connectDB = async (URI) => {
    try {
        await mongoose.connect(URI);
        console.log("Database connected successfully");

    }
    catch (err) {
        console.log("Database connection failed", err);
    }
}

module.exports = connectDB;
