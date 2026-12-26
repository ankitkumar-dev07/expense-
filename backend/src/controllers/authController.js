import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { signAccess, signRefresh, hashToken } from '../utils/tokens.js';
import { registerSchema, loginSchema } from '../validators/schemas.js';
const cookieOpts = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/api/auth',
});
function issue(res, user) {
  const jti = crypto.randomUUID(),
    refresh = signRefresh(user.id, jti);
  user.refreshTokenHash = hashToken(refresh);
  return user.save().then(() => {
    res.cookie('accessToken', signAccess(user.id), {
      ...cookieOpts(),
      path: '/',
      maxAge: 15 * 60 * 1000,
    });
    res.cookie('refreshToken', refresh, {
      ...cookieOpts(),
      maxAge: Number(process.env.REFRESH_TOKEN_DAYS || 30) * 864e5,
    });
  });
}
export async function register(req, res) {
  const p = registerSchema.safeParse(req.body);
  if (!p.success)
    return res.status(400).json({ message: p.error.issues[0].message });
  if (await User.exists({ email: p.data.email.toLowerCase() }))
    return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create({
    name: p.data.name,
    email: p.data.email,
    passwordHash: await bcrypt.hash(p.data.password, 12),
  });
  await issue(res, user);
  res.status(201).json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      currency: user.currency,
    },
  });
}
export async function login(req, res) {
  const p = loginSchema.safeParse(req.body);
  if (!p.success)
    return res.status(400).json({ message: 'Invalid credentials' });
  const user = await User.findOne({ email: p.data.email.toLowerCase() }).select(
    '+passwordHash +refreshTokenHash'
  );
  if (!user || !(await bcrypt.compare(p.data.password, user.passwordHash)))
    return res.status(401).json({ message: 'Email or password is incorrect' });
  await issue(res, user);
  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      currency: user.currency,
    },
  });
}
export async function refresh(req, res) {
  try {
    const raw = req.cookies.refreshToken;
    if (!raw)
      return res.status(401).json({ message: 'Refresh session missing' });
    const p = jwt.verify(raw, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(p.sub).select('+refreshTokenHash');
    if (!user || user.refreshTokenHash !== hashToken(raw))
      return res.status(401).json({ message: 'Refresh session invalid' });
    await issue(res, user);
    res.json({ ok: true });
  } catch {
    return res.status(401).json({ message: 'Refresh session expired' });
  }
}
export async function logout(req, res) {
  if (req.user) {
    req.user.refreshTokenHash = undefined;
    await req.user.save();
  }
  res.clearCookie('accessToken', { ...cookieOpts(), path: '/' });
  res.clearCookie('refreshToken', cookieOpts());
  res.json({ ok: true });
}
export async function me(req, res) {
  res.json({
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      currency: req.user.currency,
      timezone: req.user.timezone,
      theme: req.user.theme,
    },
  });
}
