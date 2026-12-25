const dotenv = require("dotenv");
dotenv.config();

if (!process.env.PORT) {
  console.error("MONGO_URI is not defined in the environment variables.");
  process.exit(1);
}

if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is not defined in the environment variables.");
  process.exit(1);
}

const config = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
};

module.exports = config;
