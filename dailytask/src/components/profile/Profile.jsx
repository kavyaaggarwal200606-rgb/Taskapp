import React, { useEffect, useState } from 'react'
import service from '../../appwrite/Service'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Taskcard from '../taskform/taskcard'



function Profile() {
const seleter = useSelector((state) => state.auth.userdata)
const navigate = useNavigate()

const [totaltask , settotaltask] = useState(0)
const [completedtask , setcompletedtask] = useState(0)
const [publictask , setpublictask] = useState(0)

const taskcalcu = async() => {
  const task = await service.getall()

  const totaltask = task.filter((task) => task.userid == seleter.$id)
  const complete = task.filter((task) => task.status == "completed")
  const publicc = task.filter((task) => task.visibility == "public")
  settotaltask(totaltask.length)
  setcompletedtask(complete.length)
  setpublictask(publicc.length)


}

useEffect(() => {
  taskcalcu()

}, [])
  



  return (
    <div className='w-full  h-[calc(100vh-200px)] flex flex-col justify-around items-center'>
      <div className='w-full h-[38%] flex flex-col justify-around items-center'>

        <div className='w-22 h-22 rounded-full '>
          <i className="fa-solid fa-user w-full h-full rounded-full"></i>
        </div>

        <div>
          <img className='w-full h-full rounded-full' src={service.privies()}>
          </img>
        </div>
<div className='w-full flex flex-col justify-center gap-0.5'>
        <p>{seleter.name}</p>
        <p>Learning, building and growing every day.</p>
        <button onClick={() => navigate('/editprofile')}>edit profile</button>
        </div>
      </div>


      {/* part two */}
      <div className='flex flex-col w-full h-[20%] '>
<div className='flex justify-center items-start w-full h-[5%]'>
<p>your statictics</p>

</div>


<div className='flex w-full h-[15%] items-center justify-around'>
<div className='flex flex-col items-center justify-around'>
<h1>{totaltask}</h1>
<h2>TOTAL TASK</h2>
</div>
<div  className='flex flex-col items-center justify-around'>
<h1>{completedtask}</h1>
<h2>COMPLETED TASK</h2>
</div>
<div  className='flex flex-col items-center justify-around'>
<h1>{publictask}</h1>
<h2>PUBLIC TASK</h2>
</div>
</div>

</div>

{/* part 3 */}

      
      <div className='flex flex-col w-full h-[38%] items-center justify-center'>
        <div className='w-full flex h-[20%] justify-start items-center'>
          <h2>YOUR PUBLIC TASK</h2>
        </div>

        <div className='flex flex-col items-center justify-around w-full h-[80%]'>
          {publictask.map((task) => (
            <div key={task.imageid}>

              <Taskcard  {...task}
              compact

              />
            </div>
          ))}
        </div>
      </div>



    </div>

    
  )
}

export default Profile