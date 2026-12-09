import React from 'react'

function Button({label,style, icon, click}) {
  return (
    <button onClick={()=>click()} className={style} >{label}{icon}</button>
  )
}

export default Button