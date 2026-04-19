'use client'
import Image from "next/image"
import {FaGithub, FaLinkedin, FaReddit,FaCode ,FaFile, FaDocker, FaChevronRight} from 'react-icons/fa'
import { FiCodesandbox, FiCode } from "react-icons/fi"
import { useEffect, useState,useRef } from "react"
import { useBody } from "../hooks/BodyProvider"
import Mouse from "../components/Mouse"



const About = () => {

  const {port, SetPort} = useBody()
  const ref = useRef(null)
  const[visible, setVisible] = useState<boolean>(false)
 

  useEffect(()=>{
    if(!ref.current) return

    const Element = document.getElementById('1')
    const observer = new IntersectionObserver(([entry]) =>{
     
        if(entry.isIntersecting){
          
          
          SetPort(1)
          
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
      <div className='px-7 sm:-mt-20 mt-10 xl:mt-3' >
        <h1 className='ss text- text-gray-100 font-[monospace] max-sm:text-[1.1rem] font-bold mb-6 text-[1.3rem]  xl:hidden tracking-wider'>About Me</h1>
  
   
    
        <div className='tracking-[.8px] text-[.86rem] md:text-[.97rem]   text-[hsl(225,18%,69%)] '>
          
           <p className="ss">
             I’m George Ezra, a software {'{engineer}'}
             {/* I enjoy building performant projects, <span className="text-slate-500">understanding memory,</span> slowly getting better at writing code that is easy to maintain,
            and ultimately <span className="text-slate-500">crafting really awesome software.</span>  */}

           </p>

            <p className='mt-6 '>
              In the past, I've had the opportunity to develop software across a variety of settings — from large corporations and fast-pacced start-ups
                to digital agencies and small product teams. Currently I’m  building software i enjoy and exploring how things work.
            </p>
            <p className='mt-6' ref={ref}>
                These experiences have given me a  <span className="text-slate-500">strong understanding </span> of how to adapt to different workflows, collaborate effectively with diverse teams, 
                and <span className="text-slate-500">deliver software</span> that meet both business and user needs.
            </p>
            <p className='mt-6' id="1">
                In my spare time, <span className="text-slate-500">I’m usually reading,</span> listening to Music, editing, <span className="text-slate-500">playing the bass,</span>  hanging out with my friends, or playing games.
            </p>
        </div>
        <section className="gap-5 hidden  sm:grid-cols-2 max-sm:gap-0 max-sm:grid-cols-1 justify-center">
          
          <div className="flex gap-8 rounded-sm mt-6 bg-slate-700  px-3 py-3 max-md:py-3 ">
             <p className="mt-2 text-2xl">5+</p>
             <p className="w-30 text-[.78rem] mt-3 font-sans">Years of experience</p>
          </div>
         
          <div className="flex gap-6 rounded-sm  mt-6 bg-slate-700  px-3 py-2 h-16 ">
             <p className="mt-2 text-2xl">30+</p>
             <p className="w-30 text-[.78rem] mt-3 font-sans">Completed projects</p>
          </div>
         
          <div className="flex gap-6 rounded-sm mt- max-sm:mt-5 md:-mt-0 bg-slate-700  px-3 py-3 ">
             <p className="mt-2 text-2xl">99%</p>
             <p className="w-30 text-[.78rem] mt-3 font-sans">Client satisfaction</p>
          </div>
         

        </section>



        <section className="mt-15">

          <div className="flex mb-3">
            <h1 className="font-bold text-lg text-white">What I do  </h1>
            <p className="mt-[.85px] ml-3"> ——</p>
            <p className="mt-[2.8px] ml-2">•  </p>
          </div>

          <article className="flex max-sm:block gap-6 justify-center">
            <div className="mt-10 ring-1 flex gap-3  ring-slate-700 w-full  text-[hsl(225,18%,63%)] rounded-md  p-2">
              <FaCode className="ml-2  text-slate-300 text-2xl mt-4" />
              <div>
                <h3 className="mt-2 ml-2 text-[.85rem] text-[hsl(166,100%,99%)]">Front-end Development</h3>
                <p className="ml-2 text-[.75rem] w-full mt-2">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                  
                </p>
              </div>
               <FaChevronRight className="ml-8 mt-6  text-stone-300" size={13}/>

            
            </div>
            <div className="mt-10 ring-1 flex gap-4 w-full ring-slate-700 text-[hsl(225,18%,63%)] rounded-md  p-2">
              <FiCodesandbox className="ml-2 text-slate-300 text-2xl mt-4"/>
              <div>
                <h3 className="mt-2 ml-2 text-[.85rem] text-white">Back-end Development</h3>
                <p className="ml-2 text-[.75rem] mt-2">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              
                </p>
              </div>
    
            
            </div>
          </article>
              
        <article className="flex max-sm:block gap-6 justify-center ">

          <div className="mt-10 ring-1 flex gap-4 w-full text-[hsl(225,18%,73%)] ring-slate-700 rounded-md p-2">
            <FaDocker className="ml-2 text-slate-300 text-2xl mt-4" />
            <div>
              <h3 className="mt-2 ml-2 text-[.85rem] text-white">Back-end Development</h3>
              <p className="ml-2 text-[.75rem] mt-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                
              </p>
            </div>
          </div>
          <div className="mt-8 ring-1 w-full flex gap-2 ring-slate-700 text-[hsl(225,18%,73%)] rounded-md p-2">
            <FaFile className="ml-2  text-slate-300 size-6 mt-3" />
            <div>
              <h3 className="mt-2 ml-2 text-[.85rem] text-white">Documentation</h3>
              <p className="ml-2 text-[.75rem] mt-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              </p>
            </div>
          
          </div>
        </article>



        </section>
      </div>
    </div>
  )
}

export default About
