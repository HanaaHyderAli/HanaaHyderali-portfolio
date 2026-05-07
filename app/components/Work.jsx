import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Work = () => {
  return (
    <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:1}} id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h4 initial={{opacity:0,y:-20}} whileInView={{opacity:1,y:0}} transition={{duration:0.3,delay:0.5}} className='text-center mb-2 text-lg font-Ovo'>
        My portfolio
      </motion.h4>
      <motion.h2 initial={{opacity:0,y:-20}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.5}} className='text-center text-5xl font-Ovo'>
        My Latest Work
      </motion.h2>
      <motion.p initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.5, delay:0.7}} className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        Welcome to my web development portfolio! Explore a collection of projects showcasing my expertise in MERN Full-Stack Web development
      </motion.p>


      <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.6, delay:0.9}} className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 my-10 gap-5 '>
        {workData.map((project,index)=>(
            <motion.div key={index} whileHover={{scale:1.05}} transition={{duration:0.3}}
            className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer border-2 border-cyan-600 group '
            style={{backgroundImage:`url(${project.bgImage})`}}>
              <a href={project.link} target='_blank' rel='noopener noreferrer'>
                    <div className='bg-linear-to-r from-cyan-100 to-green-200 border-2 border-cyan-600 w-11/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center flex-row justify-between duration-500 group-hover:bottom-7'>
                     <div>
                        <h5 className='font-semibold text-sm'>{project.title}</h5>
                     <p className='text-sm text-gray-700'>{project.description}</p>
                        </div>
                    <div className='border rounded-full border-black w-9 h-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition'>
                      <Image src={assets.send} alt='' className='w-5' />  
                    </div>
                    </div></a>
                    
            </motion.div>
        )

        )}
      </motion.div>
    </motion.div>
  )
}

export default Work
