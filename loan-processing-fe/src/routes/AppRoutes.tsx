import {Routes,Route,Navigate} from 'react-router-dom';
// import { useAuth } from "../hooks/useAuth";
import Login from '../pages/Login.tsx';
import {Home} from '../pages/Home';
import {LoanApplication} from '../pages/LoanApplication.tsx';
import { useAuth } from '../hooks/useAuth.ts';

export const AppRoutes = () => {
    const { user } = useAuth();
  return (
    <Routes>
     <Route path="/login" element={<Login />} />
      <Route path="/apply" element={user ? <LoanApplication /> : <Navigate to="/login" />} />
      <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
}