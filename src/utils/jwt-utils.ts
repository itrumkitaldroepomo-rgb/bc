import { env } from '@/configs/env';
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

export const signJWT = (payload: any) => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '2h' });
};

export const verifyJWT = <T>(token: string): T => {
  return jwt.verify(token, env.JWT_SECRET) as T;
};



dotenv.config();
const secret = process.env.JWT_SECRET as string;

export const generateToken = (payload: object) => {
  return jwt.sign(payload, secret, { expiresIn: "1h" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, secret);
}