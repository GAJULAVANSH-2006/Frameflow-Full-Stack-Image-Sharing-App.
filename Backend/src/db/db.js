const mongoose = require("mongoose")

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("Mongodb connect sucessfully");
    
}

module.exports = connectDB

