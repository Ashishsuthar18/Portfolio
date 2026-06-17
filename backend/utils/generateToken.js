const jwt = require("jsonwebtoken");

/**
 * Signs a JWT for the given admin id.
 */
const generateToken = (adminId) => {
  return jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

/**
 * Attaches the JWT to the response as an httpOnly cookie.
 * httpOnly + sameSite mitigate XSS/CSRF token theft far better than
 * storing the token in localStorage.
 */
const setTokenCookie = (res, token) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.cookie(process.env.COOKIE_NAME || "honey_admin_token", token, {
    httpOnly: true,
    secure: isProduction, // HTTPS only in production
    sameSite: isProduction ? "none" : "lax", // "none" allows cross-site (e.g. Vercel <-> Render)
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });
};

const clearTokenCookie = (res) => {
  res.clearCookie(process.env.COOKIE_NAME || "honey_admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });
};

module.exports = { generateToken, setTokenCookie, clearTokenCookie };
