const Jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

//token middleware
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if header exists and follows "Bearer <token>" format
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1]; // extract token part
    const decoded = Jwt.verify(token, process.env.SECRET_KEY); // verify and decode

    // Attach user info from token to request object
    req.user = decoded;

    // Proceed to next middleware or controller
    next();

  } catch (err) {
    // Handle specific JWT errors
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Token expired. Please log in again.' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(403).json({ success: false, message: 'Invalid token.' });
    }

    // Default fallback
    return res.status(500).json({ success: false, message: 'Server error during token verification.' });
  }
};

module.exports = verifyToken;