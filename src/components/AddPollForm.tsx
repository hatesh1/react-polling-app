import "./style.scss"
import { useEffect, useState } from "react"
import { AntdInput } from "./AntdInput"
import { AntdButton } from "./AntdButton"
import { message } from "antd"
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../configuaration/firebase"
import { useSelector } from "react-redux"
import SinglePoll from "./SinglePoll"

const AddPollform = () => {
     const currentUser = useSelector((state: any) => state.user)

    const [question, setQuestion] = useState("")
    const [option1, setOption1] = useState("")
    const [option2, setOption2] = useState("")
    const [option3, setOption3] = useState("")
    const [option4, setOption4] = useState("")

    const handleSubmit = async () => {

        if (!question) {
            message.error("Question is Required!")
            return
        }
        if (!option1) {
            message.error("Option 1 is Required!")
            return
        }
        if (!option2) {
            message.error("Option 2 is Required!")
            return
        }
        if (!option3) {
            message.error("Option 3 is Required!")
            return
        }
        if (!option4) {
            message.error("Option 4 is Required!")
            return
        }

        try {
            await addDoc(collection(db, "polls"), {
                question: question,
                option1: option1,
                option2: option2,
                option3: option3,
                option4: option4,
                userEmail: currentUser.email,
                createdAt: new Date().getTime()
            });
            message.success("Poll Created Sucessfully!")
            setQuestion("")
            setOption1("")
            setOption2("")
            setOption3("")
            setOption4("")
            getPolls()

        } catch (error) {
            console.error(error)
            message.error("Error in poll creation!")
        }
    }

    useEffect(() => {
        getPolls()
    }, [])

    const [polls, setPolls] = useState([])

    const getPolls = async () => {
        const querySnapshot = await getDocs(collection(db, "polls"));
        const allPosts: any = []

        querySnapshot.forEach((doc) => {
            allPosts.push({
                ...doc.data(),
                id: doc.id
            })
        });

        setPolls(allPosts)
    }

    console.log("Polls==========> ", polls)

    return (
        <div>
        <form className="pollingForm">
            <h2>Create Poll</h2>

            <AntdInput
                placeholder="Enter Your Poll Question"
                type="text" className="questionInput" value={question}
                onChange={(e: any) => setQuestion(e.target.value)}
            />

            <AntdInput
                placeholder="Enter Option 1"
                type="text" value={option1}
                onChange={(e: any) => setOption1(e.target.value)}
            />
            <AntdInput
                placeholder="Enter Option 2"
                type="text" value={option2}
                onChange={(e: any) => setOption2(e.target.value)}
            />
            <AntdInput
                placeholder="Enter Option 3"
                type="text" value={option3}
                onChange={(e: any) => setOption3(e.target.value)}
            />
            <AntdInput
                placeholder="Enter Option 4"
                type="text" value={option4}
                onChange={(e: any) => setOption4(e.target.value)}
            />

            <div></div>
            <AntdButton
                text="Create Poll"
                onClick={handleSubmit}
            />
        </form>

         {polls.map((singleData: any, index: number) => {
                return (
                    <SinglePoll
                        key={index}
                        data={singleData}
                        getPolls={getPolls}
                    />
                )
            })}

        </div>
    )
}

export default AddPollform