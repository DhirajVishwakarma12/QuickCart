const express = require("express")
const http = require("http")
const connectToDB = require("./db/db")
connectToDB()

const app = http.createServer("express")

module.exports = app