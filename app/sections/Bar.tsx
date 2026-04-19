import React from 'react'

const Bar = ({set, bar}:any) => {
  return (
    <div className='justify-end xl:hidden  max-sm:justify-center flex sm:-ml-10'>
      <div className={bar?'glass3 -mt-5 ring-[.7px] rounded-lg ml- flex  fixed z-10 h-100 max-sm:w-80 w-100 right-5':'out'} onClick={()=>{set(false)}}>
        <div className="fixed justify-center h-full w-full p-7 flex justify-cstart">
        <ul>
          <li className='text-[hsl(225,5%,81%)] text-lg tracking-wide bg-[hsl(225,30%,29%)] py-3 rounded-full px-23 '>Overview</li>
          <li className='text-[hsl(225,5%,81%)] text-lg tracking-wide mt-4 bg-[hsl(225,30%,28%)] text-center ring- py-3 rounded-full px-20 '>About</li>
          <li className='text-[hsl(225,5%,81%)] text-lg tracking-wide mt-5 bg-[hsl(225,30%,28%)] py-3 rounded-full px-20 '>Experience</li>
          <li className='text-[hsl(225,5%,81%)] text-lg tracking-wide mt-5 bg-[hsl(220,20%,29%)] py-3 text-center rounded-full px-20 '>Projects</li>
          <li className='text-[hsl(225,5%,81%)] text-lg tracking-wide mt-5 bg-[hsl(225,35%,28%)] py-3 text-center rounded-full px-20 '>Connect</li>
        </ul>
        </div>
    </div>
    </div>
  )
}

export default Bar
