import React from 'react'

function Button({children, onclick, ...props}) {
  return (
    <button onclick={onclick} {...props}>{children}</button>
  )
}

export default Button