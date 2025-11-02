import jwt from "jsonwebtoken";

// oru Function Parameter la next nu send aachuna kandipa adhu middle ware function dha nu find paniranum :
export function authRequired(req, res, next) {
  const auth = req.headers.authorization || "";

  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

  if (!token) return res.status(401).json({ message: "No Token" });

  try {
    
    console.log(req);

    req.user = jwt.verify(token, process.env.JWT_SECRET);

    console.log(req.user);

    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid Token" });
  }
}

export function adminOnly(req, res, next) {
  if (!req.user?.isAdmin)
    return res.status(403).json({ message: "Admin Only" });
  next();
}
