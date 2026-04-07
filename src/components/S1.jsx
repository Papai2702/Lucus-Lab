import React from 'react'
import ScrollReveal from "./ScrollReveal";
import ScrollFloat from './ScrollFloat';

const S1 = () => {
  return (
    <div className='px-6'>
      <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
        >
          Every messege that takes 2+ hours to answer leads to Lost sales. Your
          AI Employee responds in seconds. Show them exactly ehat they need.
          Closses order right in chats.
        </ScrollReveal>
    </div>
  )
}

export default S1
