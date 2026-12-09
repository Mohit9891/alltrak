const db = require('../config/db');

exports.addRider = (req, res) => {
  const {
    rider_type, employee_code, first_name, last_name,
    contact_number, email, state, city, zone,
    home_address, locality, pincode, landmark,
    work_start_time, work_end_time, supervisor,
    experience, status, employee_type,
    is_night_rider, is_dummy, company_id
  } = req.body;

  db.query(
    `INSERT INTO riders (
      rider_type, employee_code, first_name, last_name,
      contact_number, email, state, city, zone,
      home_address, locality, pincode, landmark,
      work_start_time, work_end_time, supervisor,
      experience, status, employee_type,
      is_night_rider, is_dummy, company_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      rider_type, employee_code, first_name, last_name,
      contact_number, email, state, city, zone,
      home_address, locality, pincode, landmark,
      work_start_time, work_end_time, supervisor,
      experience, status || 'Active', employee_type || 'Company',
      is_night_rider || false, is_dummy || false, company_id || null
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
      }
      res.status(201).json({ message: 'Rider added successfully', riderId: result.insertId });
    }
  );
};

//let query
//attributes
//placeholder
//bulking of sql

exports.getRiders = (req, res) => {
  const { name, state, zone, supervisor, rider_type, status } = req.query;

  const conditions = [];
  const values = [];

  if (name) {
    conditions.push(`CONCAT(r.first_name, ' ', r.last_name) LIKE ?`);
    values.push(`%${name}%`);
  }
  if (state) { conditions.push(`r.state = ?`); values.push(state); }
  if (zone) { conditions.push(`r.zone = ?`); values.push(zone); }
  if (supervisor) { conditions.push(`r.supervisor = ?`); values.push(supervisor); }
  if (rider_type) { conditions.push(`r.rider_type = ?`); values.push(rider_type); }
  if (status) { conditions.push(`r.status = ?`); values.push(status); }

  let query = `
    SELECT r.*, c.name AS company_name
    FROM riders r
    LEFT JOIN companies c ON r.company_id = c.id
  `;

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(` AND `);
  }

  query += ` ORDER BY r.created_at DESC`;

  db.query(query, values, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
};

exports.getRiderById = (req, res) => {
  db.query('SELECT * FROM riders WHERE id = ?', [req.params.id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    if (results.length === 0) return res.status(404).json({ message: 'Rider not found' });
    res.json(results[0]);
  });
};

exports.updateRider = (req, res) => {
  const allowedFields = [
    'rider_type', 'employee_code', 'first_name', 'last_name',
    'contact_number', 'email', 'state', 'city', 'zone',
    'home_address', 'locality', 'pincode', 'landmark',
    'work_start_time', 'work_end_time', 'supervisor',
    'experience', 'status', 'employee_type',
    'is_night_rider', 'is_dummy', 'company_id'
  ];

  const attributes = allowedFields.filter(field => req.body[field] !== undefined);

  if (attributes.length === 0) {
    return res.status(400).json({ message: 'No valid fields to update' });
  }

  const values = attributes.map(field => {
    const value = req.body[field];
    return field === 'company_id' && value === '' ? null : value;
  });

  const setClause = attributes.map(field => `${field} = ?`).join(', ');
  let query = `UPDATE riders SET ${setClause} WHERE id = ?`;
  values.push(req.params.id);

  db.query('SELECT id FROM riders WHERE id = ?', [req.params.id], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    if (rows.length === 0)
      return res.status(404).json({ message: 'Rider not found' });

    db.query(query, values, (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
      }
      res.json({ message: 'Rider updated successfully' });
    });
  });
};


exports.deleteRider = (req, res) => {
  db.query('DELETE FROM riders WHERE id = ?', [req.params.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Rider not found' });
    res.status(200).json({ message: 'Rider deleted successfully' });
  });
};