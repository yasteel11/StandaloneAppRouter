using my.EmployeeCentral as my from '../db/schema';

service EmployeeService {
    @requires: 'Employee'
    @readonly entity Employees as projection on my.Employees;
}
