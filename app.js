// main.js (Entry Point)
const express = require('express');
const employeeRoutes = require('./controller/empController');

const app = express();
app.use(express.json());

app.use('/employees', employeeRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
