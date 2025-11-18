import React, { useEffect } from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import {auth} from '../../config/firebase'
import { useState } from 'react'
import { signOut } from 'firebase/auth'

function Navbar() {
  const navigate = useNavigate()
  const [log, setLog] = useState(false)

  useEffect(() => {
    auth.onAuthStateChanged(function (user) {
      if (user) {
        // User is signed in.
        console.log("User is signed in:", user);
        setLog(true)
      } else {
        // No user is signed in.
        console.log("No user is signed in.");
        setLog(false)
      }
    });
  }, [])

  function Logout() {
    signOut(auth).then(() => {
      console.log('User signed out successfully');
      navigate('/login');
    }).catch((error) => {
      console.log('Error signing out:', error);
    });
  }


  return (
    <div className='py-5 flex justify-between items-center'>
      <h2 className='text-2xl font-bold'>Personal</h2>
      <div className='flex items-center'>
        <Link className='list-none px-5' to={"/home"}>Home</Link>
        <Link className='list-none px-5' to={"/blogs"}>Blogs</Link>
        <Link className='list-none px-5'>About</Link>

        {
          log ? <button className='button-style hidden md:block' onClick={Logout}>Logout</button> : <button className='button-style hidden md:block' onClick={() => navigate("/login")}>Login</button>
        }
      </div>
    </div>
  )
}

export default Navbar