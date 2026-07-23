import React, { useEffect, useState } from 'react'
import "../styles/Mens.css"
import axios from 'axios'
import { Link } from 'react-router-dom'
const Mens = () =>
   {
 

  // let array = [1,2,3,4,5,6,7,8,9,0]

  let [data , setdata] = useState([])
  let url = "https://five2-53-ecom-backend.onrender.com/mens"


  console.log(data)

  let getdata = () =>{
    axios.get(url).then((res)=>{
      setdata(res.data)
    }).catch(()=>{
      alert("network error")
    })

  }


  useEffect(()=>{
    getdata()
  },[])

  return (
    < div className="mens-container">
    
  

    {data.map((X)=>{
      return (
        <div className="mens-card">
                    <Link to={"/Products/Mens"}>

          <img src={X.url} alt="" width={"100%"} height={"100%"} />

          </Link>
        </div>
      )
    })}
    


    
    
    </div>
  )
}

export default Mens