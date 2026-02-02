import React from 'react'
import './r1.css'
import b1 from '../../assets/b1.jpg'
import b2 from '../../assets/b2.jpg'
import b3 from '../../assets/b3.jpg'

const R1 = () => {
  return (
    <div className='r1'>
      <label htmlFor="beauty" id='lb1'> &nbsp; Beauty & Spa</label>
      <div className="pr1">
        <div className="chr11">
          <img src={b1} />
        </div>
        <div className="chr12">
          <img src={b2} />
        </div>
        <div className="chr13">
          <img src={b3} />
        </div>
      </div>
      <div className="label">
        <div className="label1">
          <label>Beauty Parlours</label>
        </div>
        <div className="label1">
          <label htmlFor="">Spa & Massages</label>
        </div>
        <div className="label1">
          <label htmlFor="">Salons</label>
        </div>
        </div>
    </div>
  )
}

export default R1
