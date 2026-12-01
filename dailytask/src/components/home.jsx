import React, { useEffect, useState } from 'react'

import { useSelector } from 'react-redux'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
import service from '../appwrite/Service'
import { useSelector } from 'react-redux'
import Input from './Input'
import Taskcard from './taskform/taskcard'



function Home() {
  const navigate = useNavigate()

  const [progress , setprogress] = useState(0)

  const [totaltask , settotal] = useState(0)
  const [completedtask, setcompleted] = useState(0)
  const userdata = useSelector((state) => state.auth.userdata)
  const time = new Date().getHours()
  const check = new Date();
  const gettasks = async() => {
    const tasks = await service.getall()

    let task = tasks.filter((task) => task.userid == userdata.$id && task.date == check.toLocaleDateString() )

   settotal(task.length)

    const donetask = task.filter((task) => task.status == "completed")
    setcompleted(donetask.length)

    
  }

  useEffect(() => {
    gettasks()
  }, [userdata])

  if(totaltask != 0){
    setprogress(completedtask / totaltask * 100)
  }else {
    setprogress(0)
  }

  
  
  let message;

  if(time < 12){
    message = "Good Morning"

  }else if(time <17){
    message = "Good Afternoon"
  }else if(time < 21){
    message = "Good Evening"

  }else {
    message = "Good Night"
  }
  return (
    <div className="flex w-full h-[calc(100vh-200px)]  flex-col justify-around bg-white items-center">
        <div className="w-full h-[30%] flex flex-col justify-around items-start m-[5px] bg-[url('/morning.png')] bg-cover" >
          

          <div>

          <h1> hi {userdata.name} , {message}</h1>
          <h2>let's make today productive </h2>

          </div>

          <div>
<Button onclick={() => navigate(`/taskform`)}>add task +</Button>

          </div>



        </div>


       <div className="w-full h-[17%] flex flex-col justify-center items-center m-[5px]">
        <div className="w-full flex justify-between items-center">
<div className='w-[30%]  items-center flex justify-around '>
  <i class="fa-solid fa-trophy"></i>

  <p>today progress</p>
  <p>{completedtask} of {totaltask} tasks completed</p>
</div>

<div>
  <h1>
{progress}%
  </h1>
</div>
</div>

<div className="w-full flex justify-center items-center">
  <Input className="w-[60%]"
  labell="progress bar"
  type="range"
  min={0}
  max={totaltask} 
  value={completedtask}
  disabled
  
  />
  
</div>
        </div>


        <div className="w-full h-[46%] flex flex-col items-center justify-evenly m-[5px]">
          <div  className="w-full h-[20%] flex justify-between items-center">
          <h1>TODAY'S tASK</h1>
          <button className='text-blue-500' onclick={navigate("/todaypost")}>view all </button>
          </div>
          <div className="w-full h-[80%] flex flex-col justify-evenly overflow-y-scroll items-center">
            {task.map((task) => {
              <div>
              <Taskcard 
              {...task}
              compact
              onupdate={gettasks}
              />
              </div>
            })}
          </div>
        </div>
    </div>
  )
}

export default Home


// .home {
//     display: flex;
//     width: 100%;
//     height: 100%;
//     flex-direction: column;
//     justify-content: space-around;
//     background-color: white;
//     align-items: center;

// }


// .welcome {
//     width: 100%;
//     height: 30%;
//     display: flex;
//     flex-direction: column;
//     justify-content: space-around;
//     align-items: flex-start;
//     margin: 5px;
//     background-image: url('/morning.png');
//     background-size: cover;
    
// }


// .progress {
//     width: 100%;
//     height: 17%;
//     display: flex;
//     flex-direction: column;
//     justify-content: center;
// align-items: center;
// margin: 5px;
// }


// .progressone{
//     width: 100%;
//     display: flex;
//     justify-content: space-around;
//     align-items: center;


// }


// .progresstwo {
//      width: 100%;
//     display: flex;
//     justify-content: center;
//     align-items: center;

// }

// .checkbox {
//     width: 60%;

// }


// .taskbar {
//     width: 100%;
//     height: 46%;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     justify-content: center;
//     margin: 5px;


// }

// .taskbar1 {
//     width: full;
//     height: 20%;
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
    

// }

// .taskbar2 {
//     width: full;
//     height: 80%;
//     display: flex;
//     flex-direction: column;
//     justify-content: space-evenly;
//     overflow-y: scroll;
//     align-items: center;
   


// }







