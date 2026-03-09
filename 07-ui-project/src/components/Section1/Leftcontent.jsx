import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Herotxt from './Herotxt'
import Arrow from './Arrow'

const Leftcontent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3'>
       
      <Herotxt />
      <Arrow />

    </div>
  )
}

export default Leftcontent