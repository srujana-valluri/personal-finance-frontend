import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard Page</h1>
      <br />
      <Link to="/">Logout</Link>
    </div>
  );
}

export default Dashboard;