import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Doctors from './Pages/Doctors'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import MyAppointments from './Pages/MyAppointments'
import MyProfile from './Pages/MyProfile'
import About from './Pages/About'
import Appointment from './Pages/Appointment'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'


const App = () => {

  return (
    <div className='mx-4 sm:mx-[10%]'>

      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Doctors' element={<Doctors />} />
        <Route path='/Doctors/:speciality' element={<Doctors />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Myappointments' element={<MyAppointments />} />
        <Route path='/MyProfile' element={<MyProfile />} />  
        <Route path='/appointment/:docId' element={<Appointment />} />

      </Routes>
      <Footer/>
    </div>
  )
}
 
export default App