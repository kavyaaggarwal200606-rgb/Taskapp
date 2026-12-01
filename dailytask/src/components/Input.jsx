import React, { forwardRef } from 'react'

function Input({
    type = "text",
    labell,
    className,
    ...props

    

}, ref) {
  return (


    <div>
        {labell && <label>{labell}</label>}
    <input ref={ref} 
    className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${className}`}
    type={type}
    {...props}
     />

    </div>
  )
}

export default forwardRef(Input)