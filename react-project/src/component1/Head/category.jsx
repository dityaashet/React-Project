import React from 'react'
import './category.css'
import { FaHamburger } from "react-icons/fa";
import { FaCoffee } from "react-icons/fa";
import { PiForkKnifeFill } from "react-icons/pi";
import { FaPizzaSlice } from "react-icons/fa";
import { PiWavesBold } from "react-icons/pi";
import { IoMdArrowDropdown } from "react-icons/io";


const Category = () => {
  return (
    <div className='list'>
      <div className="all"><label>ALL</label></div>
      <div className="burger">
        <div className="img-burger"><FaHamburger/></div>
        <label htmlFor=""id='br1'> BURGER</label>
      </div>
      <div className="coffee">
        <div className="img-coffee"><FaCoffee /></div>
        <label htmlFor=""id='br1'>COFFEE</label>
      </div>
      <div className="fastfood">
        <div className="img-fastfood" ><PiForkKnifeFill /></div>
        <label htmlFor="" id='br2'>FASTFOOD<IoMdArrowDropdown/></label >
      </div>
      <div className="pizza">
        <div className="img-pizza"><FaPizzaSlice /></div>
        <label htmlFor=""id='br1'>PIZZA</label>
      </div>
      <div className="salad"><div className="img-salad"><PiWavesBold/></div>
        <label htmlFor=""id='br1'> SALAD</label>
      </div>
    </div>
  )
}

export default Category
