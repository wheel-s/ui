'use client'
import { useBody } from '../hooks/BodyProvider'
import { useState, useEffect, useRef } from 'react'
import { FaCode, FaEnvelope, FaSearchLocation, FaGithub, FaLinkedin, FaReddit} from 'react-icons/fa'
import { FaDownload } from 'react-icons/fa6'
import Link from 'next/link'
import { div } from 'framer-motion/client'

const Skills = () => {

    const {port, SetPort} = useBody()
      const ref = useRef(null)
      const[visible, setVisible] = useState<boolean>(false)
     
    
      useEffect(()=>{
        if(!ref.current) return
    
        const Element = document.getElementById('1')
        const observer = new IntersectionObserver(([entry]) =>{
         
            if(entry.isIntersecting){
              
              
              SetPort(4)
              
              setVisible(true)
            
            }
            else{
              setVisible(false)
            }
    
          },
          {
            threshold:0.1
          });
        observer.observe(ref.current);
        return ()=> observer.disconnect()
         
      },[])
  return (
    <div>
    <div className=' max-xl:grid px-5 sm:justify-end '>


       <div className='bg-[hsl(220,43%,13.5%)]  text-[hsl(220,15%,81%)] p-6 rounded-md font-sans text-[.9rem]' >
        <h2 className='font-bold text-centr font-[monospace] text-base sm:text-[1.05rem] mb-2 '>Let's build something amazing together</h2>
        <p className='text-[.83rem] font-sans text-[hsl(220,15%,61%)]'>I'm currently available for freelance projects and full-time opportunities.</p>

        <div className='flex j max-sm:justify-start justify-start text-[hsl(220,15%,76%)]'>
          <p className="ring- w-60 max-sm:w-full  text-center mt-5 bg-[hsl(220,35%,36%)]  justify-center rounded-full tex px-6 py-2.5 h-10 cursor-pointer">Let's talk →</p>
        </div>
        <div className='mt-6 flex gap-3 text-[hsl(220,15%,71%)]'>
            <FaEnvelope className='mt-1'/>
            <p>toushirou2002@gmail.com</p>
        </div>
       <div className='mt-3 flex gap-3 text-[hsl(220,15%,71%)]'>
         <FaSearchLocation className='mt-1'/>
         <p>Availanle worldwide</p>
       </div>
       <div className='flex mt-2 justify-start text-[hsl(220,15%,71%)]'>
        <div className='flex gap-2 justify-center  max-sm:w-full ring-1 w-60 text-center mt-5 rounded-full tex px-6 py-[10px] h-10 cursor-pointer'>
            <p className=" text-[.89rem]">Download <span className='text-[.75rem]'>CV</span> </p>
            <FaDownload className='mt-1'  />
          </div>
       </div>
 
       </div> 


        <div className='  rounded-md  p-7'>
            <p ref={ref}  className='tracking-wider f mt-2 text-[hsl(220,15%,71%)] text-center'></p>
        </div>




    </div>
            <div className='  justify-center  ss flex text-[hsl(225,17%,31%)]   mt-8  mb-4  gap-5 text-2xl mb'>
            <Link target='_blank' href="https://github.com/wheel-s"> <FaGithub className="mr-3 text-[1.4rem] cursor-pointer"/></Link>

            <a  target='_blank' href="https://www.linkedin.com/in/ezra-george-0b5b062b3"> <FaLinkedin className="mr-3 text-[1.4rem] cursor-pointer"/></a>
            <a  target='_blank' href="https://www.linkedin.com/in/ezra-george-0b5b062b3/"><FaReddit className="mr-3 text-[1.4rem] cursor-pointer"/></a>
            <a  target='_blank' href="mailto:toshirou2002@gmail.com"><FaEnvelope className=" cursor-pointer text-[1.4rem]"/></a>
              
        
        </div>
        <p className='text-center mb-5 font-[monospace]'>Copyright  all rights reserved 2026</p>

    </div>
  )
}

export default Skills
