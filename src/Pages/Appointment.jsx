import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../Context/AppContext';
import { assets } from '../assets/assets';

const Appointment = () => {
  const { docId } = useParams();
  const { doctors,currencySymbol } = useContext(AppContext);
  
  const daysofWeek = ['SUN','MON','TUE','WED','THU','FRI','SAT']

  const [docInfo, setDocInfo] = useState(null);
  const[docSlots,setDocSlots]= useState([]);
  const[slotIndex,setSlotIndex] = useState(0)
  const[slotTime,setSlotTime] = useState('')

  const getAvailableSlots = async () => { 
    setDocSlots([])

    let today = new Date()
    for(let i=0;i<7;i++){
      // getting dates with index
      let currentDate = new Date(today)
      currentDate.setDate(today.getDate()+i)

      // setting end time and date with index
      let endTime =  new Date()
      endTime.setDate(today.getDate()+i)
      endTime.setHours(21,0,0,0)

      // setting hours
      if(today.getDate===currentDate.getDate()){
        currentDate.setHours(currentDate.getHours()>10?currentDate.getHours()+1:10)
        currentDate.setMinutes
        (currentDate.getMinutes()>30?30:0)
      } else{
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }
      let timeSlots = []

      while(currentDate<endTime){
        let formattedTime = currentDate.toLocaleTimeString([],{hour: '2-digit',minute:'2-digit'})

        // add slot to the array
        timeSlots.push({
          datetime: new Date(currentDate),
          time:formattedTime
        })
        // increment current time by 30 minutes
        currentDate.setMinutes(currentDate.getMinutes()+30)
      }
      setDocSlots(prev=>([...prev,timeSlots]))
    }

  }

  useEffect(()=>{
    getAvailableSlots()
  },[docInfo])
  
  useEffect(() => { 
    const foundDoctor = doctors.find(doc => doc._id === docId);
    setDocInfo(foundDoctor || null);
    console.log(foundDoctor);
  }, [doctors, docId]);

  useEffect(()=>{
    console.log(docSlots);
  },[docSlots])

  return (
    <div>
      {/* ---------doctor details -------- */}
      {docInfo ? (
        <div className='flex flex-col sm:flex-row gap-4'>
          <div>
            <img
              className='bg-blue-600 w-full sm:max-w-72 rounded-lg'
              src={docInfo.image}
              alt={docInfo.name}
              onError={(e) => { e.target.src = '/images/default-doctor.png'; }}
            />
          </div>
          <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
            {/* doc info name, degree, experience */}
            <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
              {docInfo.name} <img className='w-5' src={assets.verified_icon} alt="" />
            </p>
            <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
              <p>{docInfo.degree} - {docInfo.speciality}</p>
              <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
            </div>
            {/* doctor about */}
            <div>
              <p className='flex items-center gap-1 text-sm font-medium text-gray-900  mt-3'>About <img src={assets.info_icon} alt="" /></p>
              <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
            </div>
            <p className='text-gray-500 font-medium mt-4'>Appointment fee  : <span  className='text-gray-600'>{currencySymbol}{docInfo.fees}</span></p>
          </div>
        </div>
      ) : (
        <p>Loading doctor information...</p>
      )}
      {/* Bookingg Slotss */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking Slots</p>
        <div>
          {
            docSlots.length > 0 && docSlots.map((item, index) => (
               <div key={index}>
                  <p>{item[0] && daysofWeek[item[0].datetime.getDay()]}</p>
                   <p>{item[0] && item[0].datetime.getDate()}</p>
               </div>
          ))
          }
        </div>
      </div>

    </div>
  );
};

export default Appointment;

