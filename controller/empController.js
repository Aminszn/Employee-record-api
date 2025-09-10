// Employee Controller for handling CRUD operations
// This controller interacts with the Employee model and handles HTTP requests
// It uses a utility module for loading and saving employee data from/to a JSON file
// It provides endpoints for getting all employees, getting a specific employee by ID,

const express = require('express');
const router = express.Router();
const Employee = require('../model/employeeMod');
const { loadEmployees, saveEmployees } = require('../utils/database');

router.get('/', (req, res) => {
  const data = loadEmployees();
  res.json(data);
});

router.get('/:id', (req, res) => {
  const data = loadEmployees();
  const emp = data.find(e => e.EmployeeID === req.params.id);
  if (!emp) return res.status(404).json({ message: 'Employee not found' });
  res.json(emp);
});

router.post('/', (req, res) => {
  const data = loadEmployees();
  const { EmployeeID } = req.body;
  if (data.some(e => e.EmployeeID === EmployeeID)) {
    return res.status(400).json({ message: 'Employee already exists' });
  }
  data.push(req.body);
  saveEmployees(data);
  res.json({ message: 'Employee added successfully' });
});

router.put('/:id', (req, res) => {
  const data = loadEmployees();
  const index = data.findIndex(e => e.EmployeeID === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Employee not found' });
  data[index] = req.body;
  saveEmployees(data);
  res.json({ message: 'Employee updated' });
});

router.delete('/:id', (req, res) => {
  let data = loadEmployees();
  const exists = data.some(e => e.EmployeeID === req.params.id);
  if (!exists) return res.status(404).json({ message: 'Employee not found' });
  data = data.filter(e => e.EmployeeID !== req.params.id);
  saveEmployees(data);
  res.json({ message: 'Employee deleted' });
});

module.exports = router;
