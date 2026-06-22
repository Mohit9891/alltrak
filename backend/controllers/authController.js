const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

exports.register = async (req, res) => {
  const { username, password, full_name } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    db.query(
      'INSERT INTO admins (username, password, full_name) VALUES (?, ?, ?)',
      [username, hashedPassword, full_name],
      (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.status(201).json({ message: 'Admin registered successfully' });
      }
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  try {
    db.query(
      'SELECT * FROM admins WHERE username = ?',
      [username],
      async (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        if (results.length === 0)
          return res.status(401).json({ message: 'Invalid credentials' });

        const admin = results[0];
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch)
          return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign(
          { id: admin.id, username: admin.username },
          process.env.JWT_SECRET,
          { expiresIn: '8h' }
        );

        res.json({ token, username: admin.username });
      }
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};