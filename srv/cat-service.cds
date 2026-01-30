using my.EmployeeCentral as my from '../db/schema';

service EmployeeService {
    @readonly entity Employees as projection on my.Employees;
}
