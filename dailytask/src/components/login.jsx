import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from './Input'
import Button from './Button'
import authentication from '../appwrite/Auth'
import { useDispatch } from 'react-redux'
import { login } from '../store/slice'
import Container from './container'
import { Link } from 'react-router-dom'


function Login() {
    const {register , handleSubmit } = useForm()
    const dispatch = useDispatch()
    const [error , seterror] = useState("")


    const submit = async(data) => {
        try {

            seterror("")
            if(!data) return 

        const dataa = await authentication.login(data)
        
            if(dataa){
                const gett = await authentication.getaccount()
                if(gett){
                dispatch(login({userData : gett}))
            }  
            }
        } catch (error) {
            seterror(error.message)
        }
      

    }
  return (




  <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center">

    <Container>
        <div className="mx-auto w-full max-w-md flex flex-col gap-6">

            {/* Signup Message */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center shadow-sm">
                <h1 className="text-lg font-semibold text-slate-800">
                    Don't have an account?
                </h1>

                <Link
                    to="/signup"
                    className="inline-block mt-2 text-indigo-600 font-semibold hover:text-indigo-800 transition"
                >
                    Sign up
                </Link>
            </div>

            { error && <h1>{error}</h1>}

            {/* Login Form */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md">

                <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">
                    Welcome Back
                </h2>

                <form
                    onSubmit={handleSubmit(submit)}
                    className="flex flex-col gap-5"
                >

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

export default Login