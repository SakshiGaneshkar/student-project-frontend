import { useForm } from "react-hook-form"
import './style.css'
import { useAuth } from "../auth/AuthContext"
import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"

export default function Login() {
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()
  const { login } = useAuth()
  const [error, setError] = useState("")

  const onLogin = async (data) => {
    const success = await login(data.emailAddress, data.password)
    if (success) {
      navigate("/dashboard")
    } else {
      setError("Login failed !!")
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(onLogin)}>
        <h2>Login</h2>

        <div className="input-field">
          <label>Email:</label>
          <input {...register("emailAddress")} type="email" required />
        </div>

        <div className="input-field">
          <label>Password:</label>
          <input {...register("password")} type="password" required />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>

        <p className="auth-text">
          New User? <NavLink to="/registration">Register</NavLink>
        </p>
      </form>
    </div>
  )
}
