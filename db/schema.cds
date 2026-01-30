namespace my.EmployeeCentral;

//@cds.persistence.skip
entity Employees {
  key id         : Integer;
    name         : String;
    username     : String;
    email        : String;
    street       : String;
    city         : String;
    latitude     : String;
    longitude    : String;


}
