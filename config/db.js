const mongoose= require('mongoose');
require("dotenv").config();
const connectDB= async()=>{
    try {
    await mongoose.connect(process.env.MONGO_URI, {
        dbName: process.env.DB_NAME,
    });
    console.log(`MongoDB Connected → ${process.env.DB_NAME}`);
} catch (error) {
    console.log("MongoDB Connection Error:", error);
}
}
module.exports = connectDB;
    