import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const authorization = req.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Falta el token" });
  }

  try {
    const token = authorization.slice(7);
    const decoded = jwt.verify(token, process.env.SECRET, {
      algorithms: ["HS256"],
    });
    if (!decoded.id || !decoded.username) {
      return res.status(401).json({ error: "Token no válido" });
    }
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: "Token no válido o caducado" });
  }
}
