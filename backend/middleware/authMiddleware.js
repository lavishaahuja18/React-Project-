// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
 
// const protect = async (req, res, next) => {
//   let token;
//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     try {
//       token = req.headers.authorization.split(" ")[1];
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded;
//       next();
//     } catch (error) {
//       res.status(401);
//       throw new Error("Not authorized");
//     }
//   }
//   if (!token) {
//     res.status(401);
//     throw new Error("No token");
//   }
  
// // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     // decoded should contain user id (e.g., { id: '...', iat: ..., exp: ... })

//     // Fetch user from DB and attach to req.user
//     const user = await User.findById(decoded.id).select('_id role name email');
//     if (!user) {
//       return res.status(401).json({ error: 'Not authorized, user not found' });
//     }

//     req.user = user; // Now req.user._id and req.user.role are available
//  next();
// };
 
// const admin = (req, res, next) => {
//   if (req.user && req.user.role === "admin") next();
//   else {
//     res.status(401);
//     throw new Error("Admin only");
//   }
// };
 
// module.exports = { protect, admin };
 

const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Protect middleware
 * - Accepts JWT from Authorization: Bearer <token> OR from cookie `jwt`
 * - Verifies token, loads user from DB, attaches safe user to req.user
 * - Responds with 401 on failure (single response, no double send)
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // 1) Extract token: Header takes precedence, else cookie
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies && req.cookies.jwt) {
      token = req.cookies.jwt;
    }

    // 2) If no token, stop here
    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    // 3) Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
      // decoded should be like: { id: '...', iat: ..., exp: ... }
    } catch (err) {
      return res.status(401).json({ message: "Not authorized, token invalid" });
    }

    // 4) Load user from DB (ensure it still exists)
    const user = await User.findById(decoded.id).select("_id role name email");
    if (!user) {
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    // 5) Attach safe user to req (no password)
    req.user = user;

    return next();
  } catch (err) {
    // Fallback: unexpected error
    return res.status(401).json({ message: "Not authorized" });
  }
};

/**
 * Admin-only guard
 */
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(401).json({ message: "Admin only" });
};

module.exports = { protect, admin };