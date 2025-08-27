import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";
import Login from "../pages/Login.tsx";
import { Home } from "../pages/Home";
import { LoanApplication } from "../pages/LoanApplication.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import Register from "../pages/Register.tsx";
import { ApplicationList } from "../pages/ApplicationList.tsx";
import { ApplicationDetails } from "../pages/ApplicationDetails.tsx";
import { SubmitApplication } from "../pages/SubmitApplication.tsx";

export const AppRoutes = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/apply"
        element={user ? <SubmitApplication /> : <Navigate to="/login" />}
      />
      <Route
        path="/home"
        element={user ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/view-applications"
        element={
          user ? <ApplicationList></ApplicationList> : <Navigate to="/login" />
        }
      />
      <Route path="/applications/:id" element={<ApplicationDetails />} />
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
};
