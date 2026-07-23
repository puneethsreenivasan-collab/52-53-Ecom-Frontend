import React, { useState } from "react";
import "../styles/Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  let [email, setemail] = useState("")
  let [password, setpassword] = useState("")
  let navigate = useNavigate()

  let url = "https://five2-53-ecom-backend.onrender.com/users"

  // create a function to generate a token

  let token = () => {

    return Math.random().toString(36).slice(2)
  }
  console.log(token())


  const handleEvent = (x) => {
    x.preventDefault()

    axios.get(url).then((res) => {
      if (res.data.find((x) => x.Email == email && x.password == password)) {
        localStorage.setItem("token", token())
        alert("login success")
        navigate("/")
      }
      else {
        alert("login failed")
      }
    })
      .catch(() => {
        alert("network error")
      })



  }

  return (
    <div className="login-container">
      <form className="login-form">
        <h2>Welcome Back</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={(x) => {
            setemail(x.target.value)
          }}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={(x) => {
            setpassword(x.target.value)
          }
          }
          required
        />

        <button onClick={handleEvent} type="submit">Login</button>


      </form>
    </div>
  );
};

export default Login;