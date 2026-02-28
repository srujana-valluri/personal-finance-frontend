import { Link } from "react-router-dom";

function Login() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Login Page</h1>
      <br />
      <Link to="/register">Go to Register</Link>
      <br />
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}

export default Login;