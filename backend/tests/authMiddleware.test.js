import { describe, expect, it } from 'vitest';
import jwt from 'jsonwebtoken';
import { protect } from '../middleware/authMiddleware.js';

const mockReq = (header) => ({ headers: { authorization: header } });
const mockRes = () => {
  const res = {};
  res.status = (status) => {
    res.statusCode = status;
    return res;
  };
  res.json = (payload) => {
    res.body = payload;
    return res;
  };
  return res;
};

describe('authMiddleware', () => {
  it('returns 401 when no token provided', () => {
    const req = mockReq(null);
    const res = mockRes();
    const next = vi.fn();

    protect(req, res, next);

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe('Authorization required.');
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 401 for invalid token', () => {
    const req = mockReq('Bearer invalid.token');
    const res = mockRes();
    const next = vi.fn();

    protect(req, res, next);

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe('Invalid or expired token.');
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next for valid token', () => {
    const token = jwt.sign({ userId: '123' }, 'change_this_secret');
    const req = mockReq(`Bearer ${token}`);
    const res = mockRes();
    const next = vi.fn();

    protect(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.userId).toBe('123');
  });
});
