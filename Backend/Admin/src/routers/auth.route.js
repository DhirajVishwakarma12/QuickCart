const express = require('express');
const authValidator = require('../validations/auth.validator');
const validationMiddleware = require("./../middlewares/auth.middleware")
const authController = require("../controllers/auth.controller")

const router = express.Router();

/**
 * @route POST /auth/register
 * @desc Register a new user
 * @access Public
 */
router.post("/register",
    authValidator.registerValidation,
    validationMiddleware,
    authController.Register);

/**
 * @route POST /auth/login
 * @desc Login a user
 * @access Public
 */
// router.post("/login", 
//     authValidator.loginValidation,
//     validationMiddleware,
//     authController.Login);

/**
 * @route POST /auth/logout
 * @desc Logout a user
 * @access Public
 */
router.post("/logout", authController.adminLogin);  
 
// /**
//  * @route GET /auth/profile
//  * @desc Get admin data
//  * @access private
//  */
// router.get("/pofile", authController.Profile)

module.exports = router;