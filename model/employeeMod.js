// Employee Model

class Employee {
  constructor(id, firstName, lastName, gender, age, department, role, salary) {
    this.EmployeeID = id;
    this.FirstName = firstName;
    this.LastName = lastName;
    this.Gender = gender;
    this.Age = age;
    this.Department = department;
    this.Role = role;
    this.Salary = salary;
  }
}    module.exports = Employee;
