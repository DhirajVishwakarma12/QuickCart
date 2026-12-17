const mongoose = require("mongoose")

exports.connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to MongoDB")
    } catch (error) {
        console.error("Error connecting to MongoDB:", error)
        mongoose.disconnect()
        process.exit(1)
    }
}
