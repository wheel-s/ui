'use client'
import Link from "next/link"
import { useEffect, useRef,useState } from "react"
import { useBody } from "../hooks/BodyProvider"
import Button from "../components/Button"

const Experience = () => {

  const {port, SetPort} = useBody()
  const ref = useRef(null)
  const[visible, setVisible] = useState<boolean>(false)

  useEffect(()=>{
    if(!ref.current) return

    const Element = document.getElementById('1')
    const observer = new IntersectionObserver(([entry]) =>{
     
        if(entry.isIntersecting){
          
          SetPort(2)
          setVisible(true)
        
        }
        else{
          setVisible(false)
        }

      },
      {
        threshold:0.1
      }
    );
    observer.observe(ref.current);
    return ()=> observer.disconnect()
     
  },[])

  return (
    <div className="">
      <div className="p-7 mt-16 lg:mt-15">
        <h1 className="mb-15 text-md text-white tracking-widest font-bold xl:hidden" >EXPERIENCE</h1>

  
        <section className="md:flex  mt-15 man lg:mt-20">

          <div className="mb-4 w-full text-[hsl(225,18%,63%)]">2022 — 2023 </div>
            <div className="xl:-ml-12 md:w-[150%]">
                <h2  className="text-[.96rem] text-white font-bold">Junior Software Engineer · Nitda</h2>
                <p   className=" text-[hsl(225,18%,63%)]  font-medium tracking-[.2px]  md:text-[.97rem]   text-[.86rem]  mt-3">
                     Developed and styled interactive web applications and
                    Contributed to technical standards and guidlines for software in projects ensuring systems met performance,
                    reliability, and security requirements.
                </p>
             
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5 w-70 md:w-100 font-sans text-[.78rem] mt-4">
                    <Button text=""/> 
                    <div   className="ml-0"><Button text="React"/></div> 
                    <div className="-ml-6 text-[.rem]"><Button text="SCSS"/></div>
                  <div className="md:-ml-13"><Button text="Python"/></div> 
                    
                  
                </div>
          </div>

        </section>

        <section className="md:flex  mt-15 man lg:mt-20 ">
 
          <div className="mb-4 w-full text-[hsl(225,18%,63%)]">2022 — 2023 </div>
            <div className="xl:-ml-12 md:w-[150%]">
                <h2  className="text-[.96rem] text-white font-bold">Junior Software Engineer · Nitda</h2>
                <p  ref={ref}  className=" text-[hsl(225,18%,63%)] tracking-[.2px]  md:text-[.97rem]   text-[.86rem]   font-medium    mt-3">
                     Developed and styled interactive web applications and
                    Contributed to technical standards and guidlines for software in projects ensuring systems met performance,
                    reliability, and security requirements.
                </p>
             
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5 w-70 md:w-100 font-sans text-[.78rem] mt-4">
                    <Button text=""/> 
                    <div  ref={ref}  className="ml-0"><Button text="React"/></div> 
                    <div className="-ml-6 text-[.rem]"><Button text="SCSS"/></div>
                  <div className="md:-ml-13"><Button text="Python"/></div> 
                    
                  
                </div>
          </div>

        </section>

        <div className="flex mt-14 lg:mt-20 hovr:text-[hsl(166,100%,49%)]">
           <Link href='/resume.pdf' className="flex ring-1 ring-white rounded-full p-4 h-12 py-3">
            <h1 className=" text-slate-300   font-semibold text-md tracking-wide  hover:text-[#00fac0] man" >View Full Resume </h1>
            <p className="  ml-2 rotate-[-15deg] text-white text-md hover:text-[#00fac0]  max-sm:rotate-[-29deg] max-sm:ml-1.5">→</p>
           </Link> 
        </div>


  

  
      </div>
    </div>
  )
}

export default Experience
