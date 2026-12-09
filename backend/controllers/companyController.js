const db = require('../config/db');

exports.addCompany = (req, res) => {
  const allowedFields = ['name', 'contact', 'address', 'city', 'state'];
  const attributes = allowedFields.filter(field => req.body[field] !== undefined);

  if (!req.body.name || attributes.length === 0) {
    return res.status(400).json({ message: 'Company name is required' });
  }

  const values = attributes.map(field => req.body[field]);
  const placeholders = attributes.map(() => '?').join(', ');

  let query = `INSERT INTO companies (${attributes.join(', ')}) VALUES (${placeholders})`;

  db.query(query, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.status(201).json({ message: 'Company added successfully', companyId: result.insertId });
  });
};

exports.getCompanies = (req, res) => {
  db.query('SELECT * FROM companies ORDER BY name ASC', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
};