const mongoose = require("mongoose")
const config  = require("../config/config")

async function connectToDB() {
    console.log("Admin's Db is connecting to Server..")

    await mongoose.connect(config.MONGO_URI)
    .then((e)=>{
        console.log("Admin's Db is connected to Server")
    }).catch((e)=>{
        console.log("Admin's Db error",e.message)
        mongoose.disconnect()
        process.exit()
    })
}

module.exports = connectToDB;