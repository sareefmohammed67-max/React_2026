import React, { useState } from "react";
import Home from "./Home";

function Ticket(){

    const[count,setcount ]=useState(1)

    const handleAdd=()=>{
        if(count==10){
            setcount(0)
        }else{
            setcount(count + 1)
        }

    }
    return(
        <div>
            <h1 className="book">count - {count}</h1>

            <button onClick={handleAdd}>Add</button>
        </div>
    )
}
export default Ticket