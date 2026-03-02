import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import PasswordReset from '../Components/PasswordReset'
import Google from '../assets/google.png'

const Login = () => {

    const navigate = useNavigate()
    const [user, setUser] = useState({ Email: "", Password: "" })
    const [error, setError] = useState(null)
    const [forgotModel, setForgotModel] = useState(false)

    const onHandleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    //    console.log("USER ==", user);
    const onHandleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (user.Email === "" || user.Password === "") {
                alert("Please fill the fields")
            }
            else {
                const res = await axios.post('/api/login', user)
                console.log("Login Completed");
                alert("Login Completed")
                navigate('/profile')
            }
        } catch (error) {
            // console.log("Error from Backend",error.response?.data);
            if (error.response?.data) {
                setError(error.response?.data.error)
            }
            console.log("Error in Login", error.message);
        }
    }

    const onGoogleAuth = () => {
        try {
            window.location.href = 'http://localhost:5000/auth/google'
            console.log("Google authentication completed");
        } catch (error) {
            console.log("Error in ", error.message);
        }
    }

    // const onForgotPasswordClick = async () => {
    //     try {
    //         await axios.get('api/password-reset-link')
    //         alert("Password Reset Mail Send to Gmail...")
    //     } catch (error) {
    //         console.log("Error in password Reset:", error);
    //     }
    // }



    return (
        <div>
            <Link className='text-blue-500 ms-4' to="/"> Back To Home</Link>
            <div className='flex flex-col items-center justify-center h-[calc(100vh-4rem)]'>
                <div className='bg-amber-200/75 rounded-md p-16'>
                    <h2 className='text-center text-3xl font-bold mb-12'>Login</h2>
                    <form onSubmit={onHandleSubmit} className='flex flex-col gap-4'>
                        <input className='border-2 border-black/50 rounded-lg p-2' type="email" placeholder="Email" value={user.Email} name='Email' onChange={onHandleChange} />
                        <input className='border-2 border-black/50 rounded-lg p-2' type="password" placeholder="Password" value={user.Password} name='Password' onChange={onHandleChange} />

                        <div>
                            <a className="text-blue-600 text-sm cursor-pointer"
                                onClick={() => { setForgotModel(true) }}
                            >
                                ForgotPassword ?
                            </a>
                        </div>



                        <button className='bg-orange-500 text-white rounded-lg p-2' type="submit">Login</button>
                    </form>
                    <div className='flex flex-col gap-4 items-center justify-center my-4'>
                        <h4>Or Login using</h4>
                        <div className='border-b-2 border-black w-full h-1'></div>
                        <button 
                          onClick={onGoogleAuth}
                        ><img src={Google} alt="" className='h-8 cursor-pointer' /></button>
                    </div>
                    {error && <p className='text-red-600'>*{error}</p>}
                </div>
            </div>
            {forgotModel && <PasswordReset close={() => { setForgotModel(false) }} />}
        </div>
    )
}

export default Login