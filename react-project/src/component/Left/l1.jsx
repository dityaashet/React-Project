import React from 'react'
import './l1.css'
import w1 from '../../assets/w1.jpg'
import w2 from '../../assets/w2.jpg'
import w3 from '../../assets/w3.jpg'

const L1 = () => {
  return (
    <div className='l1'>
        <label htmlFor="wedding" id='lb1'> &nbsp; Wedding Requisites</label>
        <div className="pl1">
            <div className="chl11">
              <img src={w1} />
            </div>
            <div className="chl12">
              <img src={w2} />
            </div>
            <div className="chl13">
              <img src={w3} />
            </div>
        </div>
        <div className="labell">
        <div className="label3">
          <label>Bonquet Halls</label>
        </div>
        <div className="label3">
          <label htmlFor="">Bridal Requisite</label>
        </div>
        <div className="label3">
          <label htmlFor="">Caterers</label>
        </div>
        </div>
      
    </div>
  )
}

export default L1
