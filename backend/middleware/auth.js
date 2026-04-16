const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  // Handle demo tokens (format: "demo.<base64payload>")
  if (token.startsWith("demo.")) {
    try {
      const payload = JSON.parse(atob(token.slice(5)));
      if (payload.exp && Date.now() > payload.exp) {
        return res.status(401).json({ message: "Demo token expired" });
      }
      req.user = { userId: payload.userId, email: payload.email, name: payload.name };
      return next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid demo token" });
    }
  }

  // Handle real JWT tokens
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
