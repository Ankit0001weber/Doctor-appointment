import React, { useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
const NavBar = () => {
  const navigate = useNavigate()

  const [showMenu, setShowMenu] = useState(false)
  const[token,setToken]=useState(true)


  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <img onClick={()=>{navigate('/')}} className='w-44 cursor-pointer' src={assets.logo} alt="" />
      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to='/' >
            <li className='py-1'>HOME</li>
            <hr className="bg-black h-0.5 w-3/5 m-auto hidden border-none outline-none" />
        </NavLink>
        <NavLink to='/Doctors'>
            <li className='py-1'>ALL DOCTORS</li>
            <hr className="bg-black h-0.5 w-3/5 m-auto hidden border-none outline-none" />
        </NavLink>
        <NavLink to='/About'>
            <li className='py-1'>ABOUT</li>
            <hr className="bg-black h-0.5 w-3/5 m-auto hidden border-none outline-none" />
        </NavLink>
        <NavLink to='/Contact'>
            <li className='py-1'>CONTACT</li>
            <hr className='border-none outline-none h-0.5 bg-black w-3/5 m-auto hidden' />
        </NavLink>
      </ul>
      <div className='flex items-center gap-4'>
        {
          token
          ? <div className='flex items-center gap-2 cursor-pointer group relative'>
            <img className='w-8 rounded-full' src={assets.profile_pic} alt="" srcSet="" />
            <img className='w-2.5' src={assets.dropdown_icon} alt="" srcSet="" />
            <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'> 
              <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'> 
                <p onClick={()=>navigate('/my-Profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                <p onClick={()=>navigate('My-Appointments')} className='hover:text-black cursor-pointer'>My appointments</p>
                <p onClick={()=>setToken(false)} className='hover:text-black cursor-pointer'>LogOut</p>
              </div>
            </div>
            
          </div>
          :<button onClick={()=>navigate('/Login')} className='bg-blue-600 text-white px-8 py-3 rounded-full font-light hidden md:block' >create account</button>
        }

      </div>
    </div>
  )
}

export default NavBar
