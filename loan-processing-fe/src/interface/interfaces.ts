export interface LoanInfo {
  id: number;
  loanAmount: number;
  loanPurpose: string;
  applicationDate: string; // can be string or Date depending on how you use it
  description: string;
  status: string;
  declineReason: string;
}
export interface Address {
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface EmploymentDetails {
  id: number;
  employerName: string;
  experienceYears: number;
  experienceMonths: number;
  annualSalary: number;
  designation: string;
  address: Address;
}

export interface ContactInfo {
  homePhone: string;
  officePhone: string;
  mobile: string;
  email: string;
}
export interface User {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string; // you can use `Date` if you parse it
  maritalStatus: string; // could be union type: "SINGLE" | "MARRIED" | ...
  ssnNumber: string;
  score: number | -1;
  address: Address;
  contactInfo: ContactInfo;
  applications: any | null; // refine later if you have an Application interface
  employmentDetails: any | null; // refine later if you have EmploymentDetails interface
}

export interface ApplicationSummary {
  id: number;
  name: string;
  loanPurpose: string;
  loanAmount: number;
  loanApplicationDate: string;
  status: string;
}