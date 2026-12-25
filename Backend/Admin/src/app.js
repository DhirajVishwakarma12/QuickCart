const express = require("express")
const http = require("http")
const connectToDB = require("./db/db")
connectToDB()

const app = express()
app.use(express.json())

module.exports = app    