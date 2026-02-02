import React from 'react'
import './r2.css'
import d1 from '../../assets/d1.jpg'
import d2 from '../../assets/d2.jpg'
import d3 from '../../assets/d3.jpg'

const R2 = () => {
  return (
    <div className='r2'>
        <label htmlFor="dailyNeeds" id='lb1'> &nbsp; Daily Needs</label>
      <div className="pr2">
        <div className="chr1">
          <img src={d1} />
        </div>
        <div className="chr2">
          <img src={d2} />
        </div>
        <div className="chr3">
          <img src={d3} />
        </div>
      </div>
      <div className="labels">
        <div className="label2">
          <label>Movies</label>
        </div>
        <div className="label2">
          <label htmlFor="">Grocery</label>
        </div>
        <div className="label2">
          <label htmlFor="">Electricians</label>
        </div>
        </div>
    </div>
  )
}

export default R2
