const { config } = require("../config/config");
const jwt = require("jsonwebtoken");

async function authMiddleware(req,res,next) {
    // Check for token in cookies or Authorization header
    const token =  await req.cookies.token || req.headers.authorization?.split(" ")[1];
    // console.log("Token from middleware:", token);

    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    
    try {
        const decoded = jwt.verify(token,config.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
    
}
module.exports = authMiddleware;
