const dotenv = require('dotenv');
dotenv.config();

if(!process.env.MONGO_URI) {
    console.error("MONGO_URI is not defined in the environment variables.");
    process.exit(1);
}

if(!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not defined in the environment variables.");
    process.exit(1);
}

if(!process.env.JWT_EXPIRATION) {
    console.error("JWT_EXPIRATION is not defined in the environment variables.");
    process.exit(1);
}   

if(!process.env.PORT) {
    console.error("PORT is not defined in the environment variables.");
    process.exit(1);
}

exports.config = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/mydatabase',
    JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret',
    JWT_EXPIRATION: process.env.JWT_EXPIRATION || '1h',
}; 