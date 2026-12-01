import React from 'react'
import authentication from '../appwrite/Auth'
import { useDispatch } from 'react-redux'
import { login } from '../store/slice'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Button from './Button'

function signup() {

    const dispacth = useDispatch()
    const {register , handleSubmit} = useForm()
    const navigate = useNavigate()

    const submit = async(data) => {
        try {
             if(!data) return 
        const create = await authentication.createaccount(data)
        if(create){
            const get = authentication.getaccount()
            if(get){
               const sub = dispacth(login({userData : get}))
               if(sub){
                navigate("/")
               }
            }

        }
        } catch (error) {
            console.log(error.message)
        }
       
    }
  return (
     <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center">
    
        <Container>
           
                {/* Login Form */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md">
    
                 
    <div>
                    <form
                        onSubmit={handleSubmit(submit)}
                        className="flex flex-col gap-5"
                    >

                          <Input
                            labell="name"
                            placeholder="Enter your name"
                            {...register("name", { required: true })}
                        />
    
                        <Input
                            type="email"
                            labell="Email"
                            placeholder="Enter your email"
                            {...register("email", { required: true })}
                        />
    
                        <Input
                            labell="Password"
                            type="password"
                            placeholder="Enter your password"
                            {...register("password", { required: true })}
                        />
    
                        <Button>
                            Login
                        </Button>
    
                    </form>
                </div>
    
            </div>
        </Container>
    
    </div>
  )
}

export default signup