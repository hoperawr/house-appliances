import { useParams, Link, useNavigate } from "react-router-dom";

export default function Unlock() {
  const hidden_code = "vikkihope";
  const admin_code = "keane";
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the browser from reloading the page
    if (e.target[0].value === hidden_code) {
      sessionStorage.setItem("role", "user");
      navigateToHome();
    }
    if (e.target[0].value === admin_code) {
      sessionStorage.setItem("role", "admin");
      navigateToHome();
    }
  };

  const navigateToHome = () => {
    navigate("/home");
  };

  return (
    <div>
      <h1>Enter unlock code</h1>
      <form onSubmit={handleSubmit}>
        <input type="password" placeholder="Enter unlock code" />
        <button type="submit">Enter</button>
      </form>
    </div>
  );
}
