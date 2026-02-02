import React from 'react'
import './right.css'
import heart from '../assets/heart.svg'
import star from '../assets/star.svg'
import user from '../assets/user.svg'
import tag from '../assets/tag.svg'
import bel from '../assets/bel.svg'

const Right = () => {
  return (
    <div className="right">
        <button id='r1'>
          <img src={heart}/>&nbsp;
          Icon Chip</button>
        <button id='r2'>
          <img src={star}/>&nbsp;
          Icon Chip</button>
        <button id='r3'>
          <img src={user}/>&nbsp;
          Icon Chip</button>
        <button id='r4'>
          <img src={tag}/>&nbsp;
          Icon Chip</button>
        <button id='r5'>
          <img src={bel}/>&nbsp;
          Icon Chip</button>
    </div>
   
  )
}

export default Right

