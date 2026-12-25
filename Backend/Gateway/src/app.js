const express = require("express");
const ProxyServer = require("express-http-proxy");
const app = express();

app.use("/admin", ProxyServer("http://localhost:3001"));
app.use("/customer", ProxyServer("http://localhost:3002"));
app.use("/services", ProxyServer("http://localhost:3003"));
app.use("/delivery-partner", ProxyServer("http://localhost:3004"));
app.use("/picker-packer", ProxyServer("http://localhost:3005"));
app.use("/introduction", ProxyServer("http://localhost:3006"));
app.use("/purchase", ProxyServer("http://localhost:3007"));

module.exports = app;