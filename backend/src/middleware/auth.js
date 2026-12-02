import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const authorization = req.get("Authorization");
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }

  const token = authorization.slice("Bearer ".length);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || typeof decoded !== "object" || !decoded.sub) {
      return res.status(401).json({ error: { message: "Unauthorized" } });
    }
    req.user = { id: decoded.sub };
    return next();
  } catch {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }
}
