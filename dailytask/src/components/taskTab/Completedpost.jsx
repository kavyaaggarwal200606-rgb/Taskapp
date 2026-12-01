import React, { useEffect, useState } from 'react'
import service from '../../appwrite/Service'
import { useSelector } from 'react-redux'
import Container from '../container'
import { useNavigate } from 'react-router-dom'
import Taskcard from '../taskform/taskcard'

function Completedpost() {

    const [task , settask] = useState()

    const navigate = useNavigate()



    const selecter = useSelector((state) => state.auth.userdata)

    
    const gettask =  async() => {
       const tasks =  await service.getall()
       const taskss = tasks.filter((task) => task.userid == selecter.$id && task.status == "completed")
       settask(taskss)


    }
     useEffect(()=> {
        gettask()
     }, [task ])


     const button = [

      {
         name : "ALL POST",
         slug : "/allpost"
      },
       {
         name : "PENDING POST",
         slug : "/pendingpost"
      },
       {
         name : "COMPLETED POST",
         slug : "/completedpost"
      },
       {
         name : "PUBLIC POST",
         slug : "/allpost"
      },



     ]
  return (
    <div className='flex h-[calc(100vh-200px)] w-full flex-col items-center justify-center m-0.5'>
        


<div className=' w-full h-[20%] flex justify-center items-center'>
         <div className='w-[75%] h-[50%] flex justify-around items-center bg-white rounded-full  '>

            {button.map((but) => (
               <button onClick={() => navigate(but.slug)}>
                  {but.name}
               </button>
            ))}

         </div>
         </div>

         <div className='h-[80%] overflow-y-scroll w-full flex flex-col items-center justify-start m-0.5  '>
            {task.map((tasks) => (
               <div key={tasks.slug} >
                  <Taskcard  
                  {...tasks}
                  
                  />
               </div>
            ))}
         </div>



            
        
    </div>
  )
}

export default Completedpost