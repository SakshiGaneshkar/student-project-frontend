import { Outlet, useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"
import "./style.css"

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h2>Welcome, {user?.fullName}</h2>
        <div className="dashboard-actions">
          <button onClick={() => navigate("/dashboard/view-students")}>
            View Students
          </button>
          <button onClick={() => navigate("/dashboard/add-student")}>
            Add Student
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
     
        <Outlet />
      </main>
    </div>
  )
}
