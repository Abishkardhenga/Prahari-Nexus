const jwt = require('jsonwebtoken');

// Secret key for JWT (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'prahari-nexus-secret-key-2024';

// Hardcoded users (since no registration for now)
const USERS = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    department: 'Intelligence Division'
  },
  {
    id: 2,
    username: 'officer',
    password: 'officer123',
    name: 'Police Officer',
    role: 'officer',
    department: 'Crime Investigation'
  },
  {
    id: 3,
    username: 'analyst',
    password: 'analyst123',
    name: 'Data Analyst',
    role: 'analyst',
    department: 'Intelligence Division'
  }
];

// Login function
function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);

  if (!user) {
    return { success: false, message: 'Invalid credentials' };
  }

  // Create JWT token
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      name: user.name,
      department: user.department
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  // Return user info (without password)
  const { password: _, ...userWithoutPassword } = user;

  return {
    success: true,
    token,
    user: userWithoutPassword
  };
}

// Middleware to verify JWT token
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

module.exports = { login, verifyToken, JWT_SECRET };
