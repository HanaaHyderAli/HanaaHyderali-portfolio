import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const About = () => {
  return (
    < motion.div id='about' className='w-full px-[12%] py-10 scroll-mt-20' initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:1}}>
      <motion.h4 className='text-center mb-2 text-lg font-Ovo' initial={{opacity:0,y:-20}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.3}}>Introduction</motion.h4>
      <motion.h2 className='text-center text-5xl font-Ovo'  initial={{opacity:0,y:-20}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.5}}>About me</motion.h2>
      <motion.div className='flex w-full flex-col lg:flex-row items-center gap-10 my-10'  initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.8}}>
        <motion.div className='w-64 sm:w-80 rounded-3xl max-w-none'  initial={{opacity:0,scale:0.9}} whileInView={{opacity:1,scale:1}} transition={{duration:0.6}}>
            <Image src={assets.hanaaful} alt='user' className='w-full rounded-3xl opacity-80'/>
        </motion.div>
        <motion.div className='flex-1'  initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.6,delay:0.5}}>
            <p className='mb-10 max-w-2xl font-Ovo'>
              I'm a Full-Stack Developer building modern web-applications using the MERN stack and Next.js. I enjoy creating clean,
              responsive interfaces with a strong focus on performance and user experience.
              I've worked with technologies like React, Redux Toolkit, Tailwind CSS and Next.js, and I'm always improving my skills by
              building real-world projects. I like turning ideas into functional, user-friendly applications and continuously growing
              as a developer.
            </p>
            <motion.ul  initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.5,delay:0.5}}
            className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                {infoList.map(({icon,title, description},index)=>(
                    (<motion.li   whileHover={{scale:1.05}}  className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-gray-200 hover:-translate-y-1 transition duration-500 ' key={index}>
                        <Image src={icon} alt={title} className='w-7 mt-3'/>
                        <h3 className='my-4 font-semibold text-gray-700'>{title}</h3>
                        <p className='text-gray-600 text-sm'>{description}</p>
                    </motion.li>)
                ))}
            </motion.ul>
             
        </motion.div>
      </motion.div>

     <div className=' flex flex-col items-center gap-5'>
        <motion.h2 className=' text-gray-700 font-Ovo text-2xl'  initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5}}>Tools I use</motion.h2>
             <motion.ul className='flex items-center gap-3 sm:gap-10 '  initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.8,delay:0.6}}>
                {toolsData.map((tool,index)=>(
                    <motion.li whileHover={{scale:1.1}} key={index}>
                     <Image src={tool} alt='Tool' className=' w-15 md:h-15  hover:-translate-y-3 transition duration-500 relative'/>
                    </motion.li>
                ))}

             </motion.ul>
     </div>
     

    </motion.div>
  )
}

export default About
