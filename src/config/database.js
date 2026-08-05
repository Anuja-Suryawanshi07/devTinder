const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://suryaanu07_db_user:JJ3i1DwvEuQQotjA@cluster0.jxodrgw.mongodb.net/devTinder");
};

module.exports = connectDB