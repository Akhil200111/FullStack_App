import axios from 'axios';
import React from 'react';
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const VerifyAccount = () => {

  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  // console.log("TOKEN= ", token);
  const navigate = useNavigate()
  
  const verifyEmail = async () => {
    try {
          const res = await axios.get('/api/verify-email', {
            params: {token},
          })
         setTimeout(() => {
           alert("Account Is Verified...")
           navigate('/login')
         }, 2000);

    } catch (error) {
      if(error.response?.data){
        alert(error.response?.data.error)
        navigate('/register')
      }
      console.log("Error in Email Verification");
    }
  }

  useEffect(() => {
    verifyEmail();
  },[])


  return (
    <div className='h-screen flex items-center justify-center'>
      <h1 className='text-4xl font-bold'>Please Wait Verfication is in Progress...</h1>
    </div>
  );
}

export default VerifyAccount;
