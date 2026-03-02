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

  const onHandleLogout = () => {

    alert("Logout Successfull")
  }

  useEffect(() => {
    fetchProfile()
  }, [])


  return (
    <div className='w-screen flex flex-col gap-7 '>
       <div className='flex items-center justify-between py-5 mx-10'>
        <h1 className='text-4xl font-bold text-shadow-lg text-shadow-red-300 text-green-300'>Profile Page</h1>
        <button className='border-none px-6 py-2 rounded-lg bg-amber-400 text-white font-bold text-xl' onClick={onHandleLogout}>Logout</button>
      </div>
      <hr />
      <div className='grid grid-cols-3 text-center text-2xl bg-yellow-50'>
        <p className='font-semibold'>Logged in User Name: {user?.name}</p>
        <p className='font-semibold'>Logged in User Email : {user?.email}</p>
      </div>
    </div>
  );
}

export default Profile;