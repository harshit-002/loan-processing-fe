import axios, { type AxiosResponse } from "axios";
import type {
  LoanInfo,
  EmploymentDetails,
  User,
} from "../interface/interfaces";

const API_URL = "http://localhost:8080/api";
axios.defaults.withCredentials = true;

interface ApplicationDetails {
  user: User;
  employmentDetails: EmploymentDetails;
  loanInfo: LoanInfo;
}
interface ApplicationDetails2 {
  user: User;
  employmentDetails: EmploymentDetails;
  application: LoanInfo;
}

interface ApplicationSummary {
  id: number;
  name: string;
  loanPurpose: string;
  loanAmount: number;
  loanApplicationDate: string;
  status: string;
}
interface apiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

export function getAllApplications(): Promise<AxiosResponse<apiResponse<Array<ApplicationSummary>>>> {
  return axios.get(`${API_URL}/application`, { withCredentials: true });
}

export function getApplicationById(id: string): Promise<AxiosResponse<apiResponse<ApplicationDetails2>>> {
  return axios.get(`${API_URL}/application/${id}`, { withCredentials: true });
}

export function submitApplication(application : ApplicationDetails){
  return axios.post(`${API_URL}/application`, application, { withCredentials: true });
}