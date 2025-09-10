# Employee Record System API

A simple **Node.js RESTful API** for managing employee records.  
This project uses an **Excel file** as the database and relies on **short-uuid** for generating unique IDs.

## Features
- CRUD operations for employees (Create, Read, Update, Delete)
- Excel sheet as the datastore (no external database required)
- `short-uuid` for unique and compact identifiers
- Clean service-based structure (utilities handle Excel read/write operations)

## Tech Stack
- **Node.js** (Express.js)
- **xlsx** (for Excel file management)
- **short-uuid** (ID generator)

## API Endpoints
- `GET /employees` — List all employees
- `GET /employees/:id` — Get a specific employee
- `POST /employees` — Create a new employee
- `PUT /employees/:id` — Update an existing employee
- `DELETE /employees/:id` — Remove an employee

Example `POST /employees` request body:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "position": "Software Engineer"
}