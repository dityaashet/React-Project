import React from 'react'
import './left.css';
import x from '../assets/x.svg'

const Left = () => {
  return (
    
       <div className='left'>
        <button id='l1'>Smooth
          <img src={x} />
        </button>
        <button id='l2'>Smooth
          <img src={x}/>
        </button>
        <button id='l3'>Smooth
          <img src={x} />
        </button>
        <button id='l4'>Smooth
          <img src={x} />
        </button>
        <button id='l5'>Smooth
          <img src={x} />
        </button>
        </div>
    
  )
}

export default Left
