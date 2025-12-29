import React from 'react'
import SmartOrganization from "../../assets/graphics/SmartOrganization.webp"
import ContextualReminders from "../../assets/graphics/ContextualReminders.webp"

const Features = () => {
  return (
    <section className='bg-[var(--color-jet-black-950)] flex m-auto overflow-hidden bg-repeat'>
 <div className='text-[var(--text-primary-50)] relative m-auto max-w-[90rem] px-24 py-32'>
    <div/>
    <h2 className='mb-28 text-center text-6xl/18 font-semibold tracking-tighter'>
        All the tools you need to <br />
        <span className='text-[var(--text-primary-700)]'>Supercharge </span> Your Opputunity capabilities
    </h2>
    <div className='grid grid-cols-2 items-center gap-x-16'>
        <figure>
            <img src={SmartOrganization} alt="Smart Organization Iphone Graphic" className='max-h-[45rem]'/>
        </figure>
    
    <div className='z-1 max-w-lg  justify-self-end'>
      <p className='mb-8 text-5xl/16 font-semibold tracking-tighter'>Smart Organization</p>
      <p>automatically categorize and tag your notes using Ai-driven analysis. 
        JobMatcher intelligentelly identifies key topics and organizes your content, making it easy to find and retrieve your notes when you need them most</p>
    </div>
    </div>
    <div>
      <div><p> contextual reminder</p>
      <p>stay on top of inportat task with Ai-powered reminders that adapt to the context of your naotes. JobMAtcher recognies deadlines,
        follow-ups, and key actions from your notes and sends timely alert to ensure nothing skips through the cracks
      </p>
      </div>
      <figure>
        <img src={ContextualReminders} alt="contextual remainder Iphone Graphic" />
      </figure>
    </div>
 </div>
    </section>
   
  )
}

export default Features