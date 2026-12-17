
const { body } = require("express-validator");

class AuthValidator {
  static RegisterUser = [
    body("username.firstName")
      .trim()
      .notEmpty()
      .withMessage("First name cannot be empty"),

    body("username.lastName")
      .trim()
      .notEmpty()
      .withMessage("Last name cannot be empty"),

    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email cannot be empty")
      .isEmail()
      .withMessage("Email must be valid")
      .normalizeEmail(),

    body("password")
      .notEmpty()
      .withMessage("Password cannot be empty")
      .isLength({ min: 6 })
      .withMessage("Password must contain at least 6 characters"),

    body("role")
      .optional()
      .isIn([
        "customer",
        "admin",
        "delivery",
        "picker",
        "service",
        "purchase",
      ])
      .withMessage("Invalid user role"),
  ];

  static LoginUser = [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email cannot be empty")
      .isEmail()
      .withMessage("Email must be valid")
      .normalizeEmail(),

    body("password")
      .notEmpty()
      .withMessage("Password cannot be empty")
      .isLength({ min: 6 })
      .withMessage("Password must contain at least 6 characters"),

    body("role")
      .notEmpty()
      .optional()
      .withMessage("Role cannot be empty")
      .isIn([
        "customer",
        "admin",
        "delivery",
        "picker",
        "service",
        "purchase",
      ])
      .withMessage("Invalid user role"),
  ];
}

module.exports = AuthValidator;
