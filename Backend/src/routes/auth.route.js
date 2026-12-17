const router = require("express").Router()
const authController = require("../controllers/auth.controller")
const AuthValidator = require("../validations/auth.validator")
const validateRequest = require("../middlewares/validation.middleware")
const authMiddleware = require("../middlewares/auth.middleware")

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post("/register", AuthValidator.RegisterUser, validateRequest, authController.Register)

/**
 * @route POST /api/auth/login
 * @description Login a user
 * @access Public
 */
router.post("/login", AuthValidator.LoginUser, validateRequest, authController.Login)   

/**
 * @route GET /api/auth/profile
 * @description Get the profile of the authenticated user
 * @access Private
 */
router.get("/profile",authMiddleware, authController.Profile)
module.exports = router