import { createContext, useContext, useState } from "react"
import Cookies from "js-cookie"
import axiosInstance from "../utils/axiosInstance"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null
  )

  const login = async (emailAddress, password) => {
    try {
      const res = await axiosInstance.post("/api/login", { emailAddress, password })
      console.log("Login response:", res.data)

      if (res.data.status) {
        Cookies.set("token", res.data.token, { expires: 1 })
        Cookies.set("user", JSON.stringify(res.data.user), { expires: 1 })
        setUser(res.data.user)
        return true;
      } else {
        console.log("Login failed:", res.data.message)
        return false
      }
    } catch (err) {
      console.error("Login error:", err)
      return false
    }
  }


  const registerUser = async (fullName, emailAddress, mobileNo, department, gender, password) => {
    try {
      const res = await axiosInstance.post("/api/register", {
        fullName,
        emailAddress,
        mobileNo,
        department,
        gender,
        password
      })
      console.log("Register response:", res.data)

      if (res.data.status) {
        Cookies.set("token", res.data.token, { expires: 1 })
        Cookies.set("user", JSON.stringify(res.data.user), { expires: 1 })
        setUser(res.data.user)
        return true
      } else {
        console.log("Registration failed:", res.data.message)
        return false
      }
    } catch (err) {
      console.error("Registration error:", err)
      return false;
    }
  };

  const logout = () => {
    Cookies.remove("token")
    Cookies.remove("user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, registerUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
