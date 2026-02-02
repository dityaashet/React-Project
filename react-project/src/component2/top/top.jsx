import React from 'react'
import './top.css'
import Bill from './left/bill'
import Recharge from './right/recharge'
const Top = () => {
  return (
    <div className='top'>
      <Bill/>
      <Recharge/>
    </div>
  )
}

export default Top
