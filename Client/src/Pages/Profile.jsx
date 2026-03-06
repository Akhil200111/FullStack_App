import axios from 'axios';
import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {

  const navigate = useNavigate()
  const [user, setUser] = useState({})

  const fetchProfile = async () => {
    try {
      const res = await axios.get('/api/profile')
      // console.log("RESPONSE DATA", res.data);
      setUser(res.data.user)
    } catch (error) {
      navigate('/login')
      console.log("Error in Fetching Data", error.message);
    }
  }

  const onHandleLogout = async () => {
    try {
      await axios.post('/api/logout', {}, { withCredentials: true })
      setUser(null)
      alert('Logout Completed...!')
      navigate('/login')
    } catch (error) {
      console.log("Error in logout", error);
    }
    alert("Logout Successfull")
  }

  useEffect(() => {
    fetchProfile()
  }, [])


  return (
    <div className='min-h-screen w-full flex flex-col items-center justify-center '>
      <h1 className='text-4xl font-bold text-shadow-lg text-shadow-red-300 text-green-300'>Profile Page</h1>
      <p className='font-semibold'>Logged in User Name: <span className='font-semibold text-green-700'>{user?.name}</span> </p>
      <p className='font-semibold'>Logged in User Email : <span className='text-blue-600'>{user?.email}</span> </p>
      <button className='border-none px-6 py-2 rounded-lg bg-amber-400 text-white font-bold text-xl' onClick={onHandleLogout}>Logout</button>



    </div>
  );
}

export default Profile;