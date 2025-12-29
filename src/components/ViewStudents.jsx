import { useEffect, useState } from "react"
import axiosInstance from "../utils/axiosInstance"
import { useNavigate } from "react-router-dom"
import "./style.css"

export default function ViewStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [successMsg, setSuccessMsg] = useState("")
  const navigate = useNavigate()

  const fetchStudents = async () => {
    try {
      const res = await axiosInstance.get("/student/get-students")
      if (res.data.status) setStudents(res.data.students)
      else setStudents([])
      setLoading(false)
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  useEffect(() => { fetchStudents() }, [])

  const handleEdit = (id) => {
    navigate(`/dashboard/add-student/${id}`)
  }

  const handleDelete = async (id) => {
    try {
      const res = await axiosInstance.delete(`/student/delete-student/${id}`)
      if (res.data.status) {
        setSuccessMsg("Student deleted successfully!")
        fetchStudents()
        setTimeout(() => setSuccessMsg(""), 3000)
      }
    } catch (err) { console.error(err) }
  }

  if (loading) return <div className="loading">Loading students...</div>

  return (
    <div className="view-students-container">
      <div className="header-section">
        <h2>All Students</h2>
      </div>

      {successMsg && <div className="success-msg">{successMsg}</div>}

      {students.length === 0 ? (
        <div className="no-data">
          <p>No students found.</p>
          <button onClick={() => navigate("/dashboard/add-student")}>Add Student</button>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Department</th>
                <th>Year</th>
                <th>Gender</th>
                <th>Action 1</th>
                <th>Action 2</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student._id}>
                  <td>{student.rollNo}</td>
                  <td>{student.fullName}</td>
                  <td>{student.email}</td>
                  <td>{student.mobile}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>{student.gender}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(student._id)}>Edit</button>
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(student._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
