import React from 'react'
import { LOGO } from '../resources/constant'

const Header = () => {
  return (
    <div className='absolute w-47 px-1 bg-linear-to-b from-black z-20'>
        <img src={LOGO}
        alt='logo'/>
        
        </div>
  )
}

export default Header