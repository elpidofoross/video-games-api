const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/protected-test", protect, (req, res) => {
  res.json({
    status: "success",
    message: "You have access to a protected route",
    user: req.user,
  });
});

module.exports = router;
