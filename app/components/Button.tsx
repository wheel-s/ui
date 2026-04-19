import React from 'react'


interface props{
    text?:string 
}
const Button = ({text}:props) => {
  return (
    <div>
       <button  className="rounded-full  text-[.82rem]   p-[.33rem] px-3.5 bg-[hsl(225,30%,12%)] ring-[hsl(220,25%,60%)] ring-1 text-[hsl(220,25%,86%)]">{text||"JavaScript"}</button>
    </div>
  )
}

export default Button
