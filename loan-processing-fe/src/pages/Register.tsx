import { useState } from "react";
import { useAuth } from "../hooks/useAuth.ts";
import { Navigate, useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [ssnNumber, setSsnNumber] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(username, password, ssnNumber);
      alert("Registration successful! Now login.");
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      <input value={ssnNumber} onChange={(e) => setSsnNumber(e.target.value)} placeholder="SSN Number" />
      <button type="submit">Register</button>
    </form>
  );
}
