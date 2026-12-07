import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'unismart_dev_secret_change_in_prod';

export function signStudentToken(student) {
  return jwt.sign(
    { id: student.id, email: student.email, rollNumber: student.roll_number },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Authorization token required.' });
  }

  try {
    req.student = jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}
