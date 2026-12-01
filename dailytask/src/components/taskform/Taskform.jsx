import React, { useCallback, useEffect } from 'react'
import { useForm  } from 'react-hook-form'
import Button from '../Button'
import { useNavigate } from 'react-router-dom'
import Input from '../Input'
import RTE from '../RTE'
import Select from '../Select'
import service from '../../appwrite/Service'
import { useSelector } from 'react-redux'
import Button from '../Button'





function Taskform({task}) {


    const navigate = useNavigate("")
    const selecter = useSelector((state)=> state.auth.userdata)

    const date = new Date();
    


    const {register , handleSubmit , watch , getValues , setValue , control} = useForm({
        defaultValues : {

            title : task?.title || "" ,
            slug : task?.slug  || "",
            description : task?.discription || "" ,
            status : task?.slug  || "pending",
            visibility : task?.visibility  || "public",
            


                    }
    })



    const submit = async(data) => {
      if(task){

        try {

          if(data.image[0]){
 const upload = await service.uploadfile(data.image[0])
   await service.deletefile(task.imageid)
            const fileid = upload.$id
          }
            

        // if(upload){
        //   await service.deletefile(task.imageid)
        //     const fileid = upload.$id
        // }

      

        await service.updatetask(task.slug ,{
          ...data,
          imageid : fileid || task.imageid,

        })
        } catch (error) {
            console.log("error in updatepost",error.message)
        }
     

      } else {

        try {

           const image = await service.uploadfile(data.image[0])
        const fileid = image.$id
        await service.createtask({
          ...data,
          likes : 0,
          userid : selecter.$id,
          imageid : fileid,
          date : date.toLocaleDateString()

        })
          
        } catch (error) {
          console.log("error in create post",error.message)
       
        }

      }
    }

    const setslug = useCallback((value)=> {
      if(value && typeof value == String()){
          return value.trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");


      }
    })


    useEffect(()=> {
      const subscription = watch((value , {name}) => {
        if(name == "title"){
          setValue("slug" , setslug(value.title), { shouldValidate: true })
        }


        
      })

      return () => subscription.unsubscribe()
    }, [watch, setslug , setValue])
  return (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">

    <div className="w-full max-w-2xl">

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">

            <h1 className="text-2xl font-bold text-slate-800 mb-2">
                {task ? "Update Task" : "Create New Task"}
            </h1>

            <p className="text-sm text-slate-500 mb-7">
                Add your task details and stay productive.
            </p>

            <form
                onSubmit={handleSubmit(submit)}
                className="flex flex-col gap-5"
            >

                <div className="w-full">
                    <Input
                        labell="Title"
                        placeholder="Enter task title"
                        {...register("title", { required: true })}
                    />
                </div>

                <div className="w-full">
                    <Input
                        labell="Slug"
                        placeholder="Enter task slug"
                        onInput={(e) => setslug(e.target.value)}
                        {...register("slug", { required: true })}
                    />
                </div>

                <div className="w-full">
                    <RTE
                        namee="description"
                        control={control}
                        label="Description"
                        defaultvalue={getValues("description")}
                    />
                </div>

                <div className="w-full">
                    <Input
                        type="file"
                        labell="Featured Image (Optional)"
                        accept="image/png, image/jpeg, image/gif"
                        {...register("image", { required: false })}
                    />
                </div>

                <div className="w-full">
                    <Select
                        label="Status"
                        options={["completed", "pending"]}
                        {...register("status", { required: true })}
                    />
                </div>

                <div className="w-full">
                    <Select
                        label="Visibility"
                        options={["public", "private"]}
                        {...register("visibility", { required: true })}
                    />
                </div>

                <div className="pt-3">
                    <Button>
                        {task ? "Update Task" : "Create Task"}
                    </Button>
                </div>

            </form>
        </div>
    </div>
</div>
  )
}

export default Taskform