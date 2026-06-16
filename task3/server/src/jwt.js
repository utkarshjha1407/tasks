import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET ?? 'change-me-in-production';
const EXPIRES_IN = '15m';

export const signToken  = (payload) => jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
export const verifyToken = (token)  => jwt.verify(token, SECRET);
