import React, { useState } from "react";
import "../styles/Register.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
  // let url = "http://localhost:5000/users";

  let url = "https://five2-53-ecom-backend.onrender.com/users";
  let navigate = useNavigate();

  let [Name, setName] = useState("");
  let [Email, setEmail] = useState("");
  let [Phone, setPhone] = useState("");
  let [dob, setdob] = useState("");
  let [gender, setgender] = useState("");
  let [password, setpassword] = useState("");
  let [confirmPassword, setconfirmPassword] = useState("");

  // console.log("Name", Name);


  const validate = () => {
    let validName = /^[A-Za-z ]+$/
    let validEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/
    let vaildphone = /^[6-9]\d{9}$/
    let vaildPassword = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/

    if (!Name || !Email || !Phone || !dob || !gender || !password || !confirmPassword) {
      alert("all the fields are required ")
      return false
    }

    if (!validName.test(Name)) {
      alert("pls enter the valid name ")
      return false
    }


    if (!vaildPassword.test(password)) {
      alert("pls enter the valid password")
      return false
    }

    if (password != confirmPassword) {
      alert("conformPassword and password dosnt match")
      return false
    }



    return true

  }

  const handleEvent = (e) => {
    e.preventDefault()
    if (!validate()) {
      return

    }


    // if Email is already in use  
    let EmailID = axios.get(url).then((res) => {
      if (res.data.find((x) => x.Email == Email)) {
        alert("Email is already in use")
        return false
      }

    })




    let data = { Name, Email, Phone, dob, gender, password };
    console.log(data)
    axios
      .post(url, data)
      .then((res) => {
        alert("data posted");
        navigate("/login");
      })
      .catch(() => {
        alert("network error");
      });
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleEvent}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={(x) => {
            setName(x.target.value);
          }}

        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={(x) => {
            setEmail(x.target.value);
          }}
        />

        <input
          type="number"
          name="phone"
          placeholder="Phone Number"
          onChange={(x) => {
            setPhone(x.target.value);
          }}
        />

        <div className="dob-section">
          <label htmlFor="dob" className="dob-title">
            Date of Birth
          </label>

          <input
            type="date"
            id="dob"
            name="dob"

            onChange={(x) => {
              setdob(x.target.value);
            }}
          />
        </div>

        <div className="gender-section">
          <label className="gender-title">Gender</label>

          <div className="gender-options">
            <label className="gender-btn">
              <input
                type="radio"
                name="gender"
                value="Male"
                onChange={(x) => {
                  setgender(x.target.value);
                }}
              />
              <span>Male</span>
            </label>

            <label className="gender-btn">
              <input
                type="radio"
                name="gender"
                value="Female"
                onChange={(x) => {
                  setgender(x.target.value);
                }}
              />
              <span>Female</span>
            </label>

            <label className="gender-btn">
              <input
                type="radio"
                name="gender"
                value="Others"
                onChange={(x) => {
                  setgender(x.target.value);
                }}
              />
              <span>Others</span>
            </label>
          </div>
        </div>

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={(x) => {
            setpassword(x.target.value);
          }}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"

          onChange={(x) => {
            setconfirmPassword(x.target.value);
          }}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
