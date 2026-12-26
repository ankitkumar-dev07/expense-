import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function auth(req, res, next) {
  try {
    const token =
      req.cookies.accessToken ||
      req.headers.authorization?.replace(/^Bearer /, '');
    if (!token)
      return res.status(401).json({ message: 'Authentication required' });
    const p = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    const user = await User.findById(p.sub);
    if (!user) return res.status(401).json({ message: 'Invalid session' });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: 'Session expired' });
  }
}
