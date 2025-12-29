import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import axiosInstance from "../utils/axiosInstance"
import { useNavigate, useParams } from "react-router-dom"
import "./style.css"

export default function AddStudent() {
  const { register, handleSubmit, reset, setValue } = useForm()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { id } = useParams() 

  useEffect(() => {
    if (id) {
      axiosInstance.get(`/student/get-students`).then(res => {
        if(res.data.status) {
          const student = res.data.students.find(s => s._id === id)
          if (student) {
            setValue("fullName", student.fullName)
            setValue("email", student.email)
            setValue("mobile", student.mobile)
            setValue("department", student.department)
            setValue("year", student.year)
            setValue("gender", student.gender)
          }
        }
      }).catch(err => {
        setError("Failed to load student data")
      })
    }
  }, [id, setValue])

  const onSubmit = async (data) => {
    try {
      let res
      if (id) {
        res = await axiosInstance.put(`/student/update-student/${id}`, data)
      } else {
        res = await axiosInstance.post("/student/add-student", data)
      }
      if (res.data.status) {
        setMessage(res.data.message)
        setError("")
        reset()
        setTimeout(() => navigate("/dashboard/student/view-students"), 2000)
      } else {
        setError(res.data.message || "Operation failed")
        setMessage("")
      }
    } catch (err) {
      setError("Failed to save student")
      setMessage("")
    }
  }

  return (
    <div className="form-container">
      <h2>{id ? "Edit Student" : "Add New Student"}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-field">
          <label>Full Name</label>
          <input {...register("fullName")} required placeholder="Enter full name"/>
        </div>
        <div className="input-field">
          <label>Email</label>
          <input {...register("email")} type="email" required placeholder="Enter email"/>
        </div>
        <div className="input-field">
          <label>Mobile</label>
          <input {...register("mobile")} required placeholder="Enter mobile number"/>
        </div>
        <div className="input-field">
          <label>Department</label>
          <input {...register("department")} required placeholder="Enter department"/>
        </div>
        <div className="input-field">
          <label>Roll No</label>
          <input {...register("rollNo")} required placeholder="Enter Roll Number" />
        </div>
        <div className="input-field">
          <label>Year</label>
          <select {...register("year")} required>
            <option value="">Select Year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
        </div>
        <div className="input-field">
          <label>Gender</label>
          <select {...register("gender")} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <div className="button-group">
          <button type="submit">{id ? "Update Student" : "Add Student"}</button>
          <button type="button" onClick={() => navigate("/dashboard/student/view-students")} className="secondary-btn">Cancel</button>
        </div>
      </form>
    </div>
  )
}
