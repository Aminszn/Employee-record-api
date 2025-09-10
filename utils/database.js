const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/employees.xlsx');

function loadEmployees() {
  if (!fs.existsSync(filePath)) return [];
  const wb = xlsx.readFile(filePath);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  return xlsx.utils.sheet_to_json(sheet);
}

function saveEmployees(data) {
  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(data);
  xlsx.utils.book_append_sheet(wb, ws, 'Employees');
  xlsx.writeFile(wb, filePath);
}

module.exports = { loadEmployees, saveEmployees };