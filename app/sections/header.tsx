'use client'
import Link from "next/link";
import Image from "next/image";
import dp from '../../public/images/sun.jpg'
import { BsThreeDotsVertical } from "react-icons/bs";

import { useEffect, useState } from "react"
import {FaGithub, FaLinkedin, FaUnderline,FaReddit, FaEnvelope, FaBars} from 'react-icons/fa'
import { useBody } from "../hooks/BodyProvider";
import Modal from "./Modal";
import Bar from "./Bar";


const Header = () => {

  const {port, SetPort}=useBody()
  const [modal, setModal] = useState<boolean>(false)
  const [bar, setBar] = useState<boolean>(false)

  // const id2 = document.getElementById("id2")
  
  return (
    <header className="xl:fixed mt-2  xl:p-10" >
      <div className="grid xl:-ml-10 xl:-mt-10">

        <div className="p-5 flex justify-between mb-10  rounded-sm">
          <div className="flex gap-3">
            <Image src={dp} alt="dp" className="rounded-full h-12" width={50} onClick={()=>{modal?setModal(false):setModal(true)}}/>
            <p className="mt-3 tracking-wide cursor-pointer text-white font-semibold">Wheel-s.</p>
            <span className="mt-2.5 -ml-0.75 cursor-pointer text-white">....</span>
          </div>
         
         <BsThreeDotsVertical size={15} className="cursor-pointer text-white mt-3.5 scale-x-220 scale-y-150" onClick={()=>{bar?setBar(false):setBar(true)}}/>
         

        </div>
            {modal && <Modal set={setModal} mod={modal}/>}
            {bar && <Bar bar={bar} set={setBar}/>}
        <div className="   m xl:mt-0">
            <h1 className="text-[1rem] text-center -ml-1 text-stone-300  font-sans tracking-[.9px] sm:text-[1.03rem]">Hi, I'm George Ezra!</h1>
            <div className="flex gap-2 -mt-1 justify-center text-white">
              <p className="tracking-wide text-xl">....</p> 
              <p className="text-blue -mt-[.5px] text-3xl ">———</p>
            </div>
                
            <h3 className="text-[1.19rem] tracking-[.3px] font-[monospace] sm:text-[1.8rem] text-center mb-.5 font-bold text-slate-200  mt-3 ">Innovative Software Solutions</h3>
            <h3 className="text-[1.15rem] tracking-[.3px] font-[monospace] sm:text-[1.7rem] text-center font-bold text-slate-200">to build a Connected <span className="text-[hsl(215,33%,53%)] md:text-2xl">{'{World}'}</span></h3>
            <p className="mt-3 text-center hidde xl:w-[34rem] text-[1.07rem]   font-medium tracking-[.1px] max-sm:text-[.95rem] text-[hsl(225,16%,29%)] ">I build accessible, digital experiences for the web.</p>
            <p className="mt-3 hidden text-center md:px-30 lg:px-1 xl:w-[35rem] px-3 lg:px-[2rem] w-full text-[.7rem] sm:text-[.87rem] tracking-wide  font-medium text-[hsl(225,16%,69%)] text-slate-300">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Natus excepturi doloribus amet tempore cumque dignissimos
              impedit molestias autem sit ducimus?
            </p>
        </div>
        {/* bg-[hsl(265,30%,15%)] */}

        <article className="flex justify-center text-sm  gap-10 max-sm:gap-5 mt-5 mb-7 tracking-wide">
          <p className="ring-[.6x] rounded-full bg-[hsl(220,35%,36%)]  px-7 sm:px-9 h-10 py-2.5  cursor-pointer">About Me</p>
          <p className="ring-1 rounded-full text-white ring-white px-6 py-2.5 sm:px-9 sm:h-10 h-9.5 cursor-pointer">Lets talk →</p>
        </article>
      </div>
        <div className="hidden  xl:block p-7 mt-5 ">
          <h3 className={port==1?"active font-bold ":"font-bold text-[hsl(225,20%,31%)] text-sm"}  id='id1'> <span className={port==1?"hidden":"mr-2 -ml-1 font-light"}> ——</span> ABOUT</h3>
           <h3 className={port==2?"active mt-7 font-bold ":"font-bold mt-7 text-[hsl(225,20%,31%)] text-sm"}  id='id2'> <span className={port==2?"hidden":"mr-2 -ml-1 font-light"}> —— </span>EXPERIENCE</h3>
            <h3 className={port==3?"active mt-7 font-bold ":"font-bold mt-7 text-[hsl(225,20%,31%)] text-sm"}  id='id3'> <span className={port==3?"hidden":"mr-2 -ml-1 font-light"}>—— </span>PROJECTS</h3>
        </div>
        {/* <div className="hidden xl:block">
          <Logo/>
        </div> */}
        
      <div className="xl:hidden   ss max-sm:flex text-[hsl(225,17%,41%)] max-sm:text-gray-400 sm:-mr-6 max-sm:-mt-6 max-sm:justify-center justify-end p-7 -mt-20  grid   gap-5 text-2xl mb-8">
        {/* <p className="rotate-90">______________</p> */}
          <p className="rotate-90 text-[.85rem] max-sm:hidden tracking-wide -ml-6.5 -mt-7 mb-4 font-[monospace]">Follow Me.</p>
          <p className="rotate-90 max-sm:hidden  mt-7 -ml-6.5 font-black">——</p>
        <div className="-mt-8 -ml-[1.7px] mb-8">
         <p className="grid ml-2 max-sm:hidden ">•</p>
         <p className="grid ml-2 max-sm:hidden  -mt-5 -mb-49">•</p> 
        </div>
           
      
  
      
       <Link target='_blank' href="https://github.com/wheel-s"> <FaGithub className="mr-3  cursor-pointer sm:text-xl sm:-mb-1.5"/></Link>

       <a  target='_blank' href="https://www.linkedin.com/in/ezra-george-0b5b062b3"> <FaLinkedin className="mr-3 sm:text-xl sm:-mb-1.5 cursor-pointer"/></a>
       <a  target='_blank' href="https://www.linkedin.com/in/ezra-george-0b5b062b3/"><FaReddit className="mr-3 sm:text-xl sm:-mb-1.5 cursor-pointer"/></a>
       <a  target='_blank' href="mailto:toshirou2002@gmail.com"><FaEnvelope className=" cursor-pointer sm:text-xl"/></a>
        
        
      </div>
    </header>
  )
}

export default Header
