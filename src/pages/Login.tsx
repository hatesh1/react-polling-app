import { Link } from "react-router-dom"
import { AntdButton } from "../components/AntdButton"
import { AntdInput } from "../components/AntdInput"
import { PasswordInput } from "../components/PasswordInput"
import "./style.scss"
import React from "react"

const Login = () => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <form onSubmit={handleLogin} className="login-form">
      <h2>Login</h2>
      <AntdInput placeholder="Enter your email" type="email" />
      <PasswordInput placeholder="Enter your password" />
      <p>
        Don't have an account?
        <Link to="/signup"> Signup</Link>
      </p>
      <AntdButton text="Login Now" />
    </form>
  )
}

export default Login