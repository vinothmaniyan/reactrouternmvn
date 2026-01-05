import React from 'react'
import { useNavigate } from 'react-router-dom'
const View=()=>{
  const  navigate=useNavigate()
    return(
        <div>
          <h1>This is view componenets</h1>
          
        <input type="button" onClick={()=>navigate("/Help")} value="Back"></input>
       {/* help kuduklam illama-1 kudukalam previous pokum */}
        </div>
    )
}
export default View