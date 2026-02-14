const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // 1️⃣ Check token exists
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // 2️⃣ Get token from header
      token = req.headers.authorization.split(" ")[1];

      // 3️⃣ Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4️⃣ Find user (remove password)
      const user = await User.findById(decoded.id).select("-password");

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      req.user = user;
      next();

    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  // 5️⃣ If no token
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
};

module.exports = { protect };
