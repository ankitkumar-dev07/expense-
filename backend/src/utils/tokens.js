import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
export const signAccess = (id) =>
  jwt.sign({ sub: id }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_TTL || '15m',
  });
export const signRefresh = (id, jti) =>
  jwt.sign({ sub: id, jti }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: `${Number(process.env.REFRESH_TOKEN_DAYS || 30)}d`,
  });
export const hashToken = (v) =>
  crypto.createHash('sha256').update(v).digest('hex');
