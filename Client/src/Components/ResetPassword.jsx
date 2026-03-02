import axios from 'axios'
import React, { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

const ResetPassword = () => {

    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [message, setMessage] = useState(null)

    const token = searchParams.get('token')

    const onsubmit = async () => {
        
        try {
            if (password === confirmPassword) {
                await axios.post('/api/reset-password', { password, token })
                navigate('/login')
            }
        } catch (error) {
           console.log("Error in button Click");
        }
    }

    const onHandleChange = (e) => {
        const value = e.target.value;
        setConfirmPassword(value)
        if (password === value) {
            setMessage("Password matching")
        }
        else {
            setMessage("Password Mismatch")
        }
    }


    return (
        <div className='h-screen flex items-center justify-center'>
            <div className='flex flex-col gap-4'>
                <h1 className='text-3xl font-bold text-center'>Please Updata Your Password Here</h1>
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password" className='border-2 p-2 font-lg' placeholder='Enter a New Password' />
                <input
                    value={confirmPassword}
                    onChange={onHandleChange}
                    type="password" className='border-2 p-2 font-lg' placeholder='Confirm Your New Password' />
                {message && <p>{message}</p>}
                <button className='px-6 py-2 bg-orange-500 text-white'
                    onClick={onsubmit}
                >Submit</button>
            </div>
        </div>
    )
}

export default ResetPassword