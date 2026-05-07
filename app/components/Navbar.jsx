'use client';
import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

const Navbar = () => {
    const [isScroll,setIsScroll]= useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            if(scrollY>50){
                setIsScroll(true)
            }else{
                setIsScroll(false)
            }
        })
    },[])
  return (
    <>
    
     <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${isScroll?"bg-linear-to-r from-cyan-100 to-green-200 bg-opacity-50 backdrop-blur-lg shadow-sm":""}`}>
        <a href="#top">
            <Image src={assets.logo} loading='eager' alt='Hanaa Hyderali' className='w-35 h-20 cursor-pointer mr-14'/>
        </a>
        <ul className='hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm opacity-80'>
            <li><a className='font-Ovo' href="#top">Home</a></li>
            <li><a className='font-Ovo' href="#about">About me</a></li>
            
            <li><a className='font-Ovo' href="#work">My work</a></li>
            <li><a className='font-Ovo' href="#contact">Contact me</a></li>
        </ul>

        <div className='flex items-center gap-4'>
            <button>
                <Image src={assets.moon} alt='' className='w-6'/>
            </button>
            <a href="#contact" className='hidden lg:flex items-center gap-3 px-10 py-2.5 border font-Ovo border-gray-500 rounded-full ml-4'>Contact<Image src={assets.arrow} loading='eager' alt='' className='w-3'/></a>
            <button className='block md:hidden ml-3' onClick={() => setIsMenuOpen(true)}>
                <Image src={assets.menu} alt='' className='w-6'/>
            </button>
        </div>


        <ul  className={`flex md:hidden flex-col gap-4 py-20 px-10 fixed top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition-all duration-500 ${isMenuOpen ? 'right-0' : '-right-64'}`}>
            <div className='absolute right-6 top-6' onClick={() => setIsMenuOpen(false)}>
                <Image src={assets.close} alt=''className='w-5 cursor-pointer' />
            </div>
            <li><a className='font-Ovo' onClick={() => setIsMenuOpen(false)} href="#top">Home</a></li>
            <li><a className='font-Ovo' onClick={() => setIsMenuOpen(false)} href="#about">About me</a></li>
            <li><a className='font-Ovo' onClick={() => setIsMenuOpen(false)} href="#services">Services</a></li>
            <li><a className='font-Ovo' onClick={() => setIsMenuOpen(false)} href="#work">My work</a></li>
            <li><a className='font-Ovo' onClick={() => setIsMenuOpen(false)} href="#contact">Contact me</a></li>
        </ul>
        </nav> 
        
    </>
  )
}

export default Navbar
