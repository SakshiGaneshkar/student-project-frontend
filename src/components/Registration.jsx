import { useForm } from "react-hook-form"
import "./style.css"
import { useAuth } from "../auth/AuthContext"
import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"

export default function Registration() {
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()
  const { registerUser } = useAuth()
  const [error, setError] = useState("")

  const onRegister = async (data) => {
    try {
      const success = await registerUser(data.fullName,data.emailAddress,data.mobileNo,data.department,data.gender,data.password)

      if (success) navigate("/dashboard")
      else setError("Registration failed")
    } catch (err) {
      setError("Something went wrong")
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(onRegister)}>
        <h2>Create Your Account</h2>

        <div className="input-field">
          <label>Full Name</label>
          <input {...register("fullName")} />
        </div>

        <div className="input-field">
          <label>Email Address</label>
          <input {...register("emailAddress")} />
        </div>

        <div className="input-field">
          <label>Mobile Number</label>
          <input {...register("mobileNo")} />
        </div>

        <div className="input-field">
          <label>Department</label>
          <input {...register("department")} />
        </div>

        <div className="input-field">
          <label>Gender</label>
          <select {...register("gender")}>
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="input-field">
          <label>Password</label>
          <input type="password" {...register("password")} />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Register</button>

        <p className="auth-text">
          Already have an account? <NavLink to="/">Login</NavLink>
        </p>
      </form>
    </div>
  )
}
