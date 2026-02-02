import React from 'react'
import './bill.css'
import logo from '../../../assets/logo.png'

const Bill = () => {
  return (
    <div className='bill'>
        <h2>Bill & Recharge <img src={logo} width={65} height={30} style={{marginLeft:20}}/></h2>
        <p className='par'>Pay your biils & recharge instantly with Justdial</p>
        <a href='.'>Explore More</a>
    </div>
  )
}

export default Bill
