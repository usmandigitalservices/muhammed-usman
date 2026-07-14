"use client"
import CursorImage from '../assets/images/cursor.png'
import ArrowIcon from '../assets/icons/arrow-w.svg'
import MessageImage from '../assets/images/message.png'
import Image from 'next/image';
import {motion} from 'framer-motion'
import { AnimatedGradientTextDemo } from './animatedtext';

export const Hero = () => {
  return (
    <div className="bg-black text-white bg-[linear-gradient(to_bottom,#000,#200D42_34%,#4F21A1_65%,#A46EDB_82%)] py-[72px] sm:py-24 relative overflow-clip">
      <div className="absolute h-[375px] w-[750px] sm:w-[1536px] sm:h-[768px] lg:w-[2400px] llg:h-[800px] rounded-[100%] bg-black left-1/2 -translate-x-1/2 border border-[#B48CDE] bg-[radial-gradient(closest-side,#000_82%,#9560EB)] top-[calc(100%-96px)] sm:top-[calc(100%-120px)]"></div>
    <div className="container relative">
      <div className="flex items-center justify-center -mt-10">
        <AnimatedGradientTextDemo/>
      </div>
      <div className="flex justify-center mt-8">
      <div className="relative w-full max-w-4xl mx-auto px-16">
      <motion.div className='absolute -left-4 top-4 hidden sm:block'
      drag
      dragSnapToOrigin
      >
      <Image src={CursorImage} alt="cursor" height={120} width={120} className='max-w-none' draggable="false"/>
      </motion.div>
      <motion.div className='absolute -right-4 top-0 hidden sm:block'
      drag
      dragSnapToOrigin
      >
      <Image src={MessageImage} alt="message" height={120} width={120} className='max-w-none' draggable="false"/>
      </motion.div>
      <h1 className='text-7xl sm:text-9xl font-bold tracking-tightner text-center'>I am Muhammed Usman <br/> Software Developer</h1>
      </div>
      </div>
      <div className="flex justify-center">
      <p className='text-xl text-center mt-8 max-w-md'>I build modern, performant web applications with Next.js, TypeScript, Node.js, and MongoDB. Passionate about turning ideas into fully functional products.</p>
      </div>
      <div className="flex justify-center mt-8">
      <a href="/projects" className='bg-white text-black py-3 px-5 rounded-lg font-medium'>View My Work</a>
      </div>


    </div>
    

    </div>
  )
};
