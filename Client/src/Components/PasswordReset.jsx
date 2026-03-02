import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const PasswordReset = ({ close }) => {
    const [email, setEmail] = useState("")

    const onForgotPasswordClick = async () => {

        try {
            if (email === "") {
                console.log("Please Enter a valied email");
                alert("Invalied Email")
            }
            else {
                await axios.post('/api/password-reset-link', {email})
                alert("Password Reset Mail send to Gmail..")
                close()
            }

        } catch (error) {
            console.log("Error in password Reset : ", error)
        }
    }


    return (
        <div className='fixed h-screen w-full top-0 left-0 bg-black/85 flex items-center justify-center'>
            <div className='bg-blue-200 p-16 flex gap-3 flex-col items-center justify-center'>
                <h1 className='text-2xl'>Please enter your Email address that you registered</h1>
                <input type="text" className='border-2 border-black p-2' value={email} onChange={(e) => setEmail(e.target.value)} />
                <div className='flex gap-6'>
                    <button className='rounded-lg bg-amber-600 px-6 py-1 text-white'
                        onClick={onForgotPasswordClick}
                    >Submit</button>
                    <button className='rounded-lg border-4 border-amber-600 px-6 py-1'
                        onClick={close}
                    >close</button>
                </div>
            </div>
        </div>
    )
}

export default PasswordReset