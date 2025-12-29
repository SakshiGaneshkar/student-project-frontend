import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./components/Login"
import Registration from "./components/Registration"
import Dashboard from "./components/Dashboard"
import AddStudent from "./components/AddStudent"
import ViewStudents from "./components/ViewStudents"
import ProtectedRoute from "./routes/ProtectedRoute"
import { AuthProvider, useAuth } from "./auth/AuthContext"

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard/view-students" /> : <Login />}
      />

      <Route path="/registration" element={<Registration />} />

      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="view-students" element={<ViewStudents />} />
        <Route path="add-student" element={<AddStudent />} />
        <Route path="add-student/:id" element={<AddStudent />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
