import { Link } from "react-router-dom";

function Register() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Register Page</h1>
      <br />
      <Link to="/">Go to Login</Link>
    </div>
  );
}

export default Register;