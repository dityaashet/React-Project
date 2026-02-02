import React from 'react'
import './body.css'
import u1 from '../assets/u1.png'
import u2 from '../assets/u2.png'
import u3 from '../assets/u3.png'
import u4 from '../assets/u4.png'
import u5 from '../assets/u5.png'


const Body = () => {
  return (
      <div className="body">
        <button id='b1'>
          <img src={u2} />&nbsp; Mr.Userpic</button>
        <button id='b2'>
          <img src={u1} />&nbsp; Mr.Userpic
        </button>
        <button id='b3'>
          <img src={u3} /> &nbsp; Mr.Userpic
        </button>
        <button id='b4'>
          <img src={u4} />&nbsp; Mr.Userpic
        </button>
        <button id='b5'>
          <img src={u5} />&nbsp; Mr.Userpic
          
        </button>
    </div>
  )
}

export default Body
