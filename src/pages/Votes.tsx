import Header from "../components/Header"
import AddPollform from "../components/AddPollForm"
import "./style.scss"

const Votes = () => {
  return (
    <div className="votes-page">
      <div className="votes-container">
        <Header />
        <AddPollform />
      </div>
    </div>
  )
}

export default Votes