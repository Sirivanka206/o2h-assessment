import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { findUserByEmailFallback, createUserFallback } from '../repositories/fallbackStore.js';

export const register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword });

    res.status(201).json({ id: user._id, email: user.email });
  } catch (error) {
    if (error.name === 'MongoNetworkError' || error.message.includes('ECONNREFUSED')) {
      const user = createUserFallback({ email, password: hashedPassword });
      return res.status(201).json({ id: user._id, email: user.email });
    }
    res.status(500).json({ message: 'Unable to register user.' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.json({ token, user: { id: user._id, email: user.email } });
  } catch (error) {
    if (error.name === 'MongoNetworkError' || error.message.includes('ECONNREFUSED')) {
      const user = findUserByEmailFallback(email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials.' });
      }
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: 'Invalid credentials.' });
      }

      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: '1d',
      });
      return res.json({ token, user: { id: user._id, email: user.email } });
    }
    res.status(500).json({ message: 'Unable to login.' });
  }
};
