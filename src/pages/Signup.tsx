import { Link, useNavigate } from "react-router-dom"
import { AntdButton } from "../components/AntdButton"
import { AntdInput } from "../components/AntdInput"
import { PasswordInput } from "../components/PasswordInput"
import "./style.scss"

import { useState } from "react"
import { message } from "antd"
import {
  getAuth,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { login } from "../redux/state"
import { useDispatch } from "react-redux"
import GoogleIcon from "../components/GoogleIcon"
import { MailOutlined, LockOutlined } from '@ant-design/icons';

const Signup = () => {

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPass, setConfirmPass] = useState("")


  const handleSignup = (e: any) => {
    e.preventDefault()

    if (!email) {
      message.error("Email is Required!")
      return
    }

    if (!password) {
      message.error("Password is Required!")
      return
    }

    if (password !== confirmPass) {
      message.error("Passwords Do Not Match!")
      return
    }

    const auth = getAuth();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential: any) => {
        const user = userCredential.user;
        console.log(user)

        const userData = {
          email: user.email,
          uid: user.uid,
        }
        dispatch(login(userData))

        message.success("Signup Successfully!")
        navigate("/")
      })
      .catch((error) => {
        console.error(error)
        message.error(error.message.replace("Firebase: Error", ""))
      });

  }

  const provider = new GoogleAuthProvider();
  const auth = getAuth();
  const googleLogin = () => {
    signInWithPopup(auth, provider)
      .then((result: any) => {
        console.log(result)
        message.success("Google Login Successfully!")

        const userData = {
          email: result.user.email,
          uid: result.user.uid,
        }

        dispatch(login(userData))

        navigate("/")
      }).catch((error) => {
        console.error(error)
        message.error(error.message.replace("Firebase: Error", ""))
      });

  }

  return (
    <form onSubmit={handleSignup} className="login-form">
      <h2>Signup</h2>
      <AntdInput placeholder="Enter your email" type="email"
      prefix={<MailOutlined style={{ color: '#1677ff' }} />}
        onChange={(e: any) => setEmail(e.target.value)}
      />
      <PasswordInput placeholder="Enter your password"
      prefix={<LockOutlined style={{ color: '#1677ff' }} />}
        onChange={(e: any) => setPassword(e.target.value)}
      />
      <PasswordInput placeholder="Confirm your password"
      prefix={<LockOutlined style={{ color: '#1677ff' }} />}
        onChange={(e: any) => setConfirmPass(e.target.value)}
      />
      <p>
        Already have an account?
        <Link to="/login" className="link-signup"> Login</Link>
      </p>
      <AntdButton text="Signup Now" onClick={handleSignup} />
      <AntdButton text="Continue With Google" icon={<GoogleIcon />} onClick={googleLogin} type="default" />
    </form>
  )
}

export default Signup