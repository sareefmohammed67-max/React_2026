import React, { useState } from "react";

export default function ApiCall() {
    const [data, setdata] = useState([])

    const handlefetch = async () => {
        let res = await fetch('https://fakestoreapi.com/products/')
        let fullres = await res.json()
        setdata(fullres)
    }
    return (
        <div>
            <button onClick={handlefetch}>CallApi</button>
         {data.map((da, i) => {
                <div>
                    <img src={da.image} height={200} width={200}> </img>
                    <h1>{da.title}</h1>
                    <h3>Price : {da.price}</h3>
                </div>

             })} 
            
        </div>
    )

}
