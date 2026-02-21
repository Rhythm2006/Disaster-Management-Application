import { registerUser, loginUser } from '../services/authService.js';

export async function register(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters.' });
        }

        const result = await registerUser(email, password);
        return res.status(201).json(result);
    } catch (error) {
        if (error.message === 'Email already registered.') {
            return res.status(409).json({ message: error.message });
        }
        return next(error);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        const result = await loginUser(email, password);
        return res.json(result);
    } catch (error) {
        if (error.message === 'Invalid email or password.') {
            return res.status(401).json({ message: error.message });
        }
        return next(error);
    }
}

export async function me(req, res) {
    res.json({ user: req.user });
}
