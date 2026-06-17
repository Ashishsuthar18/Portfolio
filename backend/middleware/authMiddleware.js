const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const Admin = require("../models/Admin");

/**
 * Protects routes that require a logged-in admin.
 * Reads the JWT from the httpOnly cookie first, falling back to the
 * Authorization: Bearer header (useful for API testing tools like Postman).
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  const cookieName = process.env.COOKIE_NAME || "honey_admin_token";

  if (req.cookies && req.cookies[cookieName]) {
    token = req.cookies[cookieName];
  } else if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token provided");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      res.status(401);
      throw new Error("Not authorized, admin no longer exists");
    }

    req.admin = admin;
    next();
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token invalid or expired");
  }
});

/**
 * Restricts a route to specific admin roles, e.g. requireRole("superadmin")
 */
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      res.status(403);
      throw new Error("Forbidden: insufficient permissions");
    }
    next();
  };
};

module.exports = { protect, requireRole };
