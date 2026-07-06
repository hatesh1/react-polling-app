import { Link, useNavigate } from "react-router-dom"
import { AntdButton } from "../components/AntdButton"
import { LoginOutlined, MailOutlined } from '@ant-design/icons'
import { AntdInput } from "../components/AntdInput"
import { PasswordInput } from "../components/PasswordInput"
import "./style.scss"
import { useDispatch } from "react-redux"
import { message } from "antd"
import { useState } from "react"
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { login } from "../redux/state"
import GoogleIcon from "../components/GoogleIcon"


const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const handleLogin = (e: any) => {
    e.preventDefault()

    if (!email) {
      message.error("Email is Required!")
      return
    }
    if (!password) {
      message.error("Password is Required!")
      return
    }

    const auth = getAuth();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential: any) => {

        const user = userCredential.user;

        const userObj = {
          email: user.email,
          uid: user.uid
        }

        dispatch(login(userObj))
        message.success("Login Successfully!")
        navigate("/")
      })
      .catch((error) => {
        console.error(error)
        message.error(error.message.replace("Firebase: Error", ""))
      });

  }

  const googleLogin = () => {
    const provider = new GoogleAuthProvider();
    const auth = getAuth();
    signInWithPopup(auth, provider)
      .then((result: any) => {
        const userData = {
          email: result.user.email,
          uid: result.user.uid,
        }
        dispatch(login(userData))
        message.success("Google Login Successfully!")
        navigate("/")
      }).catch((error) => {
        console.error(error)
        message.error(error.message.replace("Firebase: Error", ""))
      });

  }

  return (
    <form onSubmit={handleLogin} className="login-form">
      <h2>Welcome Back</h2>
      
      <AntdInput 
        placeholder="Email" 
        type="email"
        prefix={<MailOutlined style={{ color: 'rgba(255,255,255,0.4)' }} />}
        onChange={(e: any) => setEmail(e.target.value)}
      />
      
      <PasswordInput 
        placeholder="Password"
        onChange={(e: any) => setPassword(e.target.value)}
      />
      
      <p>
        Don't have an account?
        <Link to="/signup" className="link-signup">Sign Up</Link>
      </p>
      
      <AntdButton 
        text="Login" 
        icon={<LoginOutlined />} 
        onClick={handleLogin} 
        type="primary" 
      />
      
      <div className="divider">
        <span>or continue with</span>
      </div>
      
      <AntdButton 
        text="Continue With Google" 
        icon={<GoogleIcon />} 
        onClick={googleLogin} 
        type="default" 
      />
    </form>
  )
}

export default Login