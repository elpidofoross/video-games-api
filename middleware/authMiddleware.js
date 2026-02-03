const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ status: "fail", message: "Not authorized (no token)" });
    }

    const token = auth.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ status: "fail", message: "Not authorized (user not found)" });
    }

    req.user = { id: user._id, role: user.role, email: user.email, username: user.username };
    next();
  } catch (err) {
    return res.status(401).json({ status: "fail", message: "Not authorized (token invalid)" });
  }
};
