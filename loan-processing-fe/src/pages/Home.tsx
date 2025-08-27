import { Navigate, useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();
  const handleGoToListOfApplication = () => {
    navigate("/view-applications");
  };
  return (
    <div>
      <h1>Welcome to the Loan Processing System</h1>
      <p>This is the home page.</p>
      <button onClick={handleGoToListOfApplication}>
        View all applications
      </button>
      <button onClick={() => navigate("/apply")}>Apply for a loan</button>
    </div>
  );
};
