import axios from "axios";

// Base URL for your Spring Boot backend
const API_URL = "http://localhost:8080/api/auth";

// Always send cookies (JSESSIONID) with requests
axios.defaults.withCredentials = true;

// -----------------------------
// Login
// -----------------------------
export const loginApi = async (username: string, password: string) => {
  console.log(username+" : "+password);
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);

  return axios.post(
    `${API_URL}/login`, params, {
      withCredentials: true,
      headers : {"Content-Type": "application/x-www-form-urlencoded"}
    }
  );
};

// -----------------------------
// Register
// -----------------------------
export const registerApi = async (
  username: string,
  password: string,
  ssnNumber: string
) => {
  return axios.post(
    `${API_URL}/register`,
    { username, password, ssnNumber },
    { withCredentials: true }
  );
};XMLDocument

// -----------------------------
// Logout
// -----------------------------
export const logoutApi = async () => {
  return axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
};

// -----------------------------
// Fetch current user (from session cookie)
// -----------------------------
export const fetchCurrentUserApi = async () => {
  return axios.get(`http://localhost:8080/api/account/me`, { withCredentials: true });
};
