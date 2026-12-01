import React, { useState } from 'react'
import Container from '../container'
import { Link } from 'react-router-dom'
import Input from '../Input'
import service from '../../appwrite/Service'
import { useNavigate } from 'react-router-dom'



function Taskcard({$id , title ,imageid, date,  status, visibility, description,likes , onupdate , compact=false }) {

    const navigate = useNavigate()

    

    const [check , setcheck] = useState(status === "completed")
    const slug = $id


    const checking = async(e) => {
        const navcheck = e.target.checked;

        setcheck(navcheck)

        const getpost = await service.gettask(slug);

        if(getpost){



    await service.updatetask({
        ...getpost,
        status : navcheck ?  "completed" : "pending"
    })
if(onupdate){
    onupdate();
}

   
}
        }


        const deletetask = async() => {
            const delet = await service.deletetask($id)

            if(delet) {
                await service.deletefile(imageid)
            }

    }

    
  return (

    
<div onClick={() => navigate(`/task/${$id}`)} className={`flex flex-col items-center justify-center ${compact ? "min-h-[76px] p-3" : "min-h-[120px] p-6"}`}>
<div
    
    className={`w-full flex flex-row items-center justify-between gap-4
    bg-white border border-slate-200 rounded-xl
    shadow-sm hover:shadow-md hover:border-blue-300
    transition-all duration-200 cursor-pointer shrink-0
    `}
>
    
        <div className="w-full flex flex-row items-center justify-between gap-4">

            {/* Left Side */}
            <div className="flex items-center gap-4 min-w-0">

                <Input
                    type="checkbox"
                    checked={check}
                    onClick={(e) => e.stopPropagation()}
                    onChange={checking}
                />

                <h2 className="text-base font-semibold text-slate-800 truncate">
                    {title}
                </h2>

            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6 shrink-0">

                <p className={`text-sm font-semibold ${
                    check ? "text-green-600" : "text-orange-500"
                }`}>
                    {check ? "Completed" : "Pending"}
                </p>

                <div className="flex items-center gap-2 text-slate-500">
                    <h2 className="text-sm font-medium">Today</h2>
                    <i className="fa-solid fa-calendar-days"></i>
                </div>

                
                    <i onClick={deletetask} className="fa-solid fa-calendar-days"></i>
               

            </div>

        </div>
    
</div>

{!compact && (<div className='flex flex-col items-center justify-center m-1'>
    <div>
        <p>{description}</p>
    </div>
    <div className='flex items-center justify-between'>
        <div>
        <p>{check ? "Completed" : "Pending"}</p>
        <p>{visibility} </p>
        <p>posted date : {date}</p>
        </div>
        <div className='flex justify-center items-center'>
            <p>likes :</p>
            <i className="fa-regular fa-heart"></i>
            <p>{likes}</p>

        </div>
    </div>
    </div>)}


</div>
  )
}

export default Taskcard