import React from 'react'
import { forwardRef } from 'react'

function Select({
    label,
    options, 
    classname, 

}, ref) {
  return (
    <div >
        {label && <p>{label}</p>}
        <select ref={ref} name="" id="">
            {options.map((op) => {
                <option key={op} value={op}>
                    {op}
                </option>
            })}
        </select>
    </div>
  )
}

export default forwardRef(Select)