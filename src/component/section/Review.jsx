import React from 'react'
import { reviews } from '../../utils/content'

const Review = () => {
  return (
    <section className='m-auto flex max-w-[90rem] flex-wrap items-center gap-x-4 px-24 '>
        <ul className='flex'>
  {reviews.map((review)=>(
            <li key={review.id} className='-mr-4 last:mr-0'>
                <img src={review.src} alt={review.alt} className=' border-[var(--text-primary-50)] rounded-full border-2 h-12  '/>
            
            </li>
        ))}
        </ul>
      <p className='text-[var(--text-primary-50)] font-light'>
        trusted by <span className='font-bold tracking-tight text-[var(--text-primary-500)]'>12,653+</span > {""}
        productivity junkies
      </p>

    </section>
  )
}

export default Review