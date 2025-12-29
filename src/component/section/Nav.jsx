import React from 'react'
import Logo from "../icons/Logo"
import {navigationLinks} from "../../utils/content"


const Nav = () => {
  return (
    <nav className="text-[var(--text-primary-50)] m-auto flex justify-between max-w-[100rem] px-24 text-lg/8 font-light">
        <a href="#" className='flex items-center gap-x-3'>
            <Logo className="h-6 w-{5}"/>
        <p className='text-xl font-bold tracking-tight'>JobMatcher</p>
        </a>
        <ul className='m-auto flex items-center gap-x-6 font-light transition-[var(--transition-slow)]'>
            {navigationLinks.map((link) => (
                <li key={link.id} className=''>
       <a className='hover:text-[var(--text-primary-700)] transistion-properties font-extralight ' href={link.href}>{link.link}</a>
                </li>
            ))}
        </ul>
        <div className='flex items-center  gap-x-3 font-extralight'>
          <button className='border-primary-50 transition-properties hover:text-[var(--text-primary-700)] hover:bg-primary-50 box-border cursor-pointer rounded-full border-1.5 py-3 px-6 '>Login</button>
          <button className='bg-[var(--text-primary-700)] px-6 py-3 rounded-full border-0.2 hover:bg-[var(--text-primary-250)] transition-[var(--transition-slow)] cursor-pointer  '>
            Get Started
          </button>
        </div>
    </nav>
  )
}

export default Nav