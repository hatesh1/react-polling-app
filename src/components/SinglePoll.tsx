import { useSelector } from "react-redux"
import { AntdButton } from "./AntdButton"
import AntdProgress from "./AntdProgressBar"
import "./style.scss"
import moment from 'moment'
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../configuaration/firebase"
import { message } from "antd"

const SinglePoll = ({ data, getPolls }: any) => {
    const currentUser = useSelector((state: any) => state.user)

    const handleDelete = async (id: string) => {
        try {
            await deleteDoc(doc(db, "polls", id));
            message.success("Poll Deleted")
            getPolls()
        } catch (error) {
            console.error(error)
            message.error("Error in deleting poll")
        }
    }

    const handleOptionClick = (option: string) => {
        console.log("option clicked", option)
    }

    return (
        <div className="singlePoll">
            <b>{data.userEmail}</b>
            <p>Question: {data.question}</p>

            <AntdProgress
                text={data.option1}
                percent={90}
                onClick={() => handleOptionClick("1")}
            />
            <AntdProgress
                text={data.option2}
                percent={50}
                onClick={() => handleOptionClick("2")}
            />
            <AntdProgress
                text={data.option3}
                percent={30}
                onClick={() => handleOptionClick("3")}
            />
            <AntdProgress
                text={data.option4}
                percent={70}
                onClick={() => handleOptionClick("4")}
            />

            <h5>{moment(data.createdAt).fromNow()}</h5>

            {currentUser.email === data.userEmail ? <AntdButton
                text="Delete"
                onClick={() => handleDelete(data.id)}
                color="danger"
            /> : null}

        </div>
    )
}

export default SinglePoll