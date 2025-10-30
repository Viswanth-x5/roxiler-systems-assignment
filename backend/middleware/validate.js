const { body, validationResult } = require("express-validator");

const validateUser = [
  body("name").isLength({ min: 20, max: 60 }).withMessage("Name must be 20-60 chars"),
  body("email").isEmail().withMessage("Invalid email"),
  body("password").matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
    .withMessage("Password 8-16 chars, 1 uppercase, 1 special"),
  body("address").isLength({ max: 400 }).withMessage("Max 400 chars"),
  (req,res,next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

module.exports = { validateUser };
