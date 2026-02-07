import { Link, useNavigate } from "react-router-dom";
 
export default function Navbar() {
  const navigate = useNavigate();
 
  const logout = () => {
    localStorage.removeItem("token");
     localStorage.removeItem("role");
    navigate("/");
  };
 
  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/add-expense">Add Expense</Link>
      <Link to="/add-income">Add Income</Link>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}