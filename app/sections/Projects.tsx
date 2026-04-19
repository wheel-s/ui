import Image from 'next/image'
import car from '../../public/images/redis.png'
import a2 from '../../public/images/carena.png'
import a3  from '../../public/images/hpp.png'
import a4 from '../../public/images/auto.png'
import Link from 'next/link'
import { useBody } from '../hooks/BodyProvider'
import { useEffect, useState, useRef } from 'react'
import { FaServer, FaShoppingCart } from 'react-icons/fa' 
import { FiShoppingBag, FiShoppingCart } from 'react-icons/fi'
import Button from '../components/Button'



const Projects = () => {

    const {port, SetPort} = useBody()
  const ref = useRef(null)
  const[visible, setVisible] = useState<boolean>(false)

  useEffect(()=>{
    if(!ref.current) return

    const Element = document.getElementById('1')
    const observer = new IntersectionObserver(([entry]) =>{
     
        if(entry.isIntersecting){
          console.log("hello")
          SetPort(3)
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
    <div>
      
      <div className='p-7 man  text-[hsl(225,18%,61%)'>
        <h1 className='text-md font-bold   mt-4 tracking-wider text-white xl:hidden'>PROJECTS</h1>
        <section className='sm:flex  justify-opossite  mt-9'>
          
            <div className=' sm:w-[150%] '>
                <a target='_blank' href={"https://github.com/wheel-s/car-ui"}><h1 className='mt-5 mb-3   cursor-pointer text-slate-100 tracking-wide'>E-Commerce Platform</h1></a>
                <p  className=' man tracking-normal text-[.92rem] text-[hsl(225,18%,61%)] '>
                  Developed a Springboot backend handling product catalog, orders, and secure payment workflows.

                </p>
              <div className='mt-4 text-[.78rem] flex gap-3 '>
                <Button text='React'/>
                <Button text='Fast API'/>
                <Button text='PostgreSQL'/>
              </div>
            </div>
              <div className='-order-1 w-full p-4 rounded-md mt-2  max-sm:'>
                {/* <div className='flex'>
                  <p className='mt-5.5 hidden text-3xl m-3 mr-4 font-sans font-semibold tracking-wider'>E.com</p>
                  <FiShoppingCart size={50} className='  text-purple-200 scale-x-150 h-20 ml-4'/>
                </div> */}
                <div className='h-30  ring-1 ring-purple-100 rounded-md py-[10.1px] px-2 -ml-4 w-52 '>
                  <Image src={a4} alt='car' width={560} className='rounded-md h-25'/>
                </div>
  
            </div>
           
        </section>

        <section className='sm:flex justify-opossite mt-13'>
          
            <div  ref={ref}className=' sm:w-[150%] '>
          <a  target='_blank' href="https://github.com/wheel-s/http-from-tcp"><h1 className='mt-5 mb-3 text-slate-100 tracking-wide text-md cursor-pointer '>HTTP Server</h1></a>     
                <p ref={ref}  className=' tracking-normal text-[.92rem] text-[hsl(225,18%,61%)] '>
                    HTTP/1.1 server built in C with manual socket handling, request parsing (requestline, header, body), 
                    response handling, chunked encoding, and binary data handling.
                </p>
              <div className='mt-4 text-[.78rem] flex gap-3'>
                <Button text='C'/>
                {/* <Button text='Socket'/> */}
                {/* <Button text='Http'/> */}
              </div>
            </div>
              <div className='-order-1 w-full mt-6 max-sm:'>
                <div className='flex ring-1 ring-purple-100 rounded-md w-52 h-29 py-5'>
                  <p className='mt-5.5 text-3xl m-3 mr-4 font-sans font-semibold tracking-wider'>HTTP</p>
                  <FaServer size={50} className='rotate-180  text-slate-200 scale-x-150 h-20 ml-4'/>
                </div>
                
            </div>
           
        </section>

        <section className='sm:flex  justify-opossite mt-13'>
          
            <div className=' sm:w-[150%]'>
                <a  target='_blank' href="https://github.com/wheel-s/redis-server"><h1 className='mt-5 mb-5 text-md text-slate-100 tracking-wide crsor-pointer'>Redis Server</h1></a>
                <p   className=' man tracking-normal text-[.92rem] text-[hsl(225,18%,61%)] '>
                  A lightweight redis-compatible in — memory store written in C++. Supports strings, lists,
                  hashes, full redis serilization protocol (RESP) parsing, multi-client concurrency, and periodic disk persistence.


                </p>
              <div className='mt-4 text-[.78rem] flex gap-3'>
                <Button text='C++'/>
                <Button text='RESP'/>
                {/* <Button text='postgreSQL'/> */}
              </div>
            </div>
              <div className='-order-1 w-full mt-6 max-sm:'>
                <Image src={car} alt='car' width={200} className='ring-1 ring-purple-100 rounded-md h-29'/>
               </div>
           
        </section>

      <div className="flex mt-16 xl:mt-10 hovr:text-[hsl(166,100%,49%)]">
        <Link  href='archive' className='flex ring-white ring-1 rounded-full p-4 h-14 py-4  w-60  mb-12 sm:mt-18'>
          <h1 className=' text-slate-300  mb-7 font-bold hover:text-[#00fac0] '>View Full Project Archive </h1>
          <p className=' ml-3 text-md text-white max-sm:ml-1.5'>→</p>         
          </Link> 
        </div>
      </div>
    </div>
  )
}

export default Projects
