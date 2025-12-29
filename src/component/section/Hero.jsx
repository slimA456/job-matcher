import React from 'react'
import ArrowRightLine from '../icons/ArrowRightLine'
import ArrowRight from '../icons/ArrowRight'
import HeroGraphic from '../../assets/graphics/HeroGraphic.webp'


const Hero = () => {
  return (
    <div className='  m-auto grid max-w-[90rem] grid-cols-[5fr_4fr] items-center gap-x-18 px-24 py-42'>
        <div className=''>
  <h1 className='text-[var(--text-primary-50)] mb-6 text-6xl font-bold tracking-tighter'>Ai-powered JobMatcher where jobseekers meet employer </h1>
  <p className='text-[var(--text-primary-100)] mb-10 text-xl/loose font-light'>Let Ai organise your jobseeking oppourtunities , <br /> saving your time and boosting productivity</p>
  <button className='bg-[var(--text-primary-700)] px-10 py-3.5 flex items-center  rounded-full group gap-x-3 '>
    <p className='text-lg/8'> Get started</p>
    <div className='w-5'>
<ArrowRightLine alt="arrow right line" className="stroke-[var(--color-shadow-grey-50)] transition[var(--transition-slow)] inline w-0  -mr-3 opacity-0 group-hover:w-3 group-hover:opacity-100 " width={2.5} />
    <ArrowRight alt="arrow right icon" className="stroke-[var(--color-shadow-grey-50)] transition[var(--transition-slow)] inline w-5 " width={2} />
    </div>
    
  </button>
        </div>
        <div className='relative'>
          
            <div className='absolute top-0 right-0 left-0 bottom-0 rounded-full blur-3xl'/>
            <img className='relative max-h-[30rem] justify-self-end' src={HeroGraphic} alt="Hero graphic showing job matcher functionality" />
          </div>
        </div>
    
  )
}

export default Hero