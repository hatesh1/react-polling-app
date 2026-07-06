import { useSelector } from "react-redux"
import { AntdButton } from "./AntdButton"
import "./style.scss"
import { getAuth, signOut } from "firebase/auth";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import { LogoutOutlined } from '@ant-design/icons'

const Header = () => {

     const currentUser = useSelector((state: any) => state.user)
     
     console.log(currentUser)
     const navigate = useNavigate()

    const logout = () => {
        console.log("logout runnning...")
         const auth = getAuth();
        signOut(auth).then(() => {
            message.success("Logout Successfully!")
            navigate("/login")
        }).catch((error) => {
            message.error("Error in Logout!")
            console.error(error)
        });
    }

    return (
        <div className="header">
            <h3>Polling App</h3>
            <div>
                <b>{currentUser.email}</b>
                <AntdButton icon={<LogoutOutlined />} text="Logout" onClick={logout} />
            </div>
        </div>
    )
}

export default Header