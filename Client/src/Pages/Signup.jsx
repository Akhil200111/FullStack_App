import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'

const Signup = () => {
  const navigate =useNavigate()
  const [user, setUser] = useState({ Name: "", Email: "", Password: "" });
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name] : e.target.value})
  }
//   console.log(user);
  
  const onHandleSubmit = async (e) => {
    e.preventDefault();
    try {
            if(user.Name == "" || user.Email === "", user.Password === ""){
                alert("Please fill all the fields")
            } else {
                const res = await axios.post('/api/register', user)
                console.log("Account Creation Completed");
                // setMessage(res.data.message)
                // alert(res.data) 
                // navigate('/login')
                alert("Please verify your Account : Verification Mail Send to Gmail")
                navigate('/')
            }

    } catch (error) {
        console.log("Error in Account Creation", error.message);
        
    }
  }




  return (
    <div>
      <Link className="text-blue-500 ms-4" to="/">
        {" "}
        Back To Home
      </Link>
      <div className="flex flex-col items-center justify-center h-[calc(100vh-4rem)]">
        <div className="bg-amber-200/75 rounded-md p-16 shadow-lg">
          <h2 className="text-center text-3xl font-bold mb-12">SignUp</h2>

          <form onSubmit={onHandleSubmit} className="flex flex-col gap-4">
            <input
              className="border-2 border-black/50 rounded-lg p-2"
              type="text"
              name="Name"
              placeholder="Name"
              value={user.Name}
              onChange={handleChange}
            />
            <input
              className="border-2 border-black/50 rounded-lg p-2"
              type="email"
              name="Email"
              placeholder="Email"
              value={user.Email}
              onChange={handleChange}
            />
            <input
              className="border-2 border-black/50 rounded-lg p-2"
              type="password"
              name="Password"
              placeholder="Password"
              value={user.Password}
              onChange={handleChange}
            />
            <button
              className="bg-orange-500 text-white rounded-lg p-2"
              type="submit"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
