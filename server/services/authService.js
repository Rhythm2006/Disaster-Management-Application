import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';

export async function registerUser(email, password) {
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
        throw new Error('Email already registered.');
    }

    const passwordHash = await User.hashPassword(password);
    const user = await User.create({ email: email.toLowerCase().trim(), passwordHash });

    return {
        token: signToken(user),
        user: { id: user._id, email: user.email }
    };
}

export async function loginUser(email, password) {
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
        throw new Error('Invalid email or password.');
    }

    const valid = await user.verifyPassword(password);
    if (!valid) {
        throw new Error('Invalid email or password.');
    }

    return {
        token: signToken(user),
        user: { id: user._id, email: user.email }
    };
}

export function verifyToken(token) {
    return jwt.verify(token, env.jwtSecret);
}

function signToken(user) {
    return jwt.sign(
        { id: user._id, email: user.email },
        env.jwtSecret,
        { expiresIn: '7d' }
    );
}

export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authentication required.' });
    }

    try {
        const decoded = verifyToken(header.slice(7));
        req.user = decoded;
        return next();
    } catch (_error) {
        return res.status(401).json({ message: 'Invalid or expired token.' });
    }
}

export function optionalAuth(req, _res, next) {
    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
        try {
            req.user = verifyToken(header.slice(7));
        } catch (_error) {
            req.user = null;
        }
    } else {
        req.user = null;
    }
    next();
}
