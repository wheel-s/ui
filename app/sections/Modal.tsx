import React from 'react'
import sun from '../../public/images/sun.jpg'
import Image from 'next/image'

const Modal = ({set, mod}:any) => {
  return (
    <div className={mod?'glass2 -mt-5 md:-ml-4 flex  fixed z-10 h-full  w-full':'out'} onClick={()=>{set(false)}}>
        <div className="fixed items-center  h-full w-full flex justify-center">
        <Image src={sun} alt='sun' width={300} className='rounded-full  h-80'/>
        </div>
    </div>
  )
}

export default Modal
