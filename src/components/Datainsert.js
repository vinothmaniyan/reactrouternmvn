import React from 'react'
import { useNavigate } from 'react-router-dom'
const Datainsert=()=>{
    const navigate=useNavigate()
    return(
        <div>
            <h1> This is datainsert components</h1>
            <br></br>
         <button onClick={()=>navigate("/View")}>Go to view Componenet</button>
        </div>
    )
}
export default Datainsert