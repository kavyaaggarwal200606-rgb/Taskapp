import React from 'react'

function Container({
  children, 
  ...props

}) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    {...props}
    >{children}</div>
  )
}

export default Container