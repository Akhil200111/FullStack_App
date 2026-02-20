import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Profile from './Pages/Profile';
import Home from './Pages/Home';

const App = () => {
  return (
    <BrowserRouter >
       <Routes>
        <Route path='/' element= {<Home/>} />
        <Route path='/login' element= {<Login/>} />
        <Route path='/register' element= {<Signup/>} />
        <Route path='/profile' element= {<Profile/>} />
       </Routes>
    </BrowserRouter>
  );
}

export default App;
