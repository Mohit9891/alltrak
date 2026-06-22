const db = require('../config/db');

exports.addCompany = (req, res) => {
  const allowedFields = ['name', 'contact', 'address', 'city', 'state'];
  const attributes = allowedFields.filter(field => req.body[field] !== undefined);
  const values = attributes.map(field => req.body[field]);
  const placeholders = attributes.map(() => '?').join(', ');

  let query = `INSERT INTO companies (${attributes.join(', ')}) VALUES (${placeholders})`;

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ message: 'Company added successfully', companyId: result.insertId });
  });
};

exports.getCompanies = (req, res) => {
  db.query('SELECT * FROM companies ORDER BY name ASC', (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};