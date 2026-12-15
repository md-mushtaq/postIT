// import {user} from "./dummy.jsx"
import { useDispatch, useSelector } from "react-redux"

export default function CurrentUser(){

    const currentUser = useSelector((state) => state.user.currentUser)
    return(
        <>
            <div className="p-3 current-user-box">
                <h6 className="text-center box-topic">WELCOME</h6>
                <p className=" text-center"><img src={currentUser.profilePic} className="img rounded-circle" style={{height: "150px", width: "150px"}} /></p>
                <h6 className="text-center">{currentUser.userName.toUpperCase()}</h6>
            </div>
        </>
    )
}