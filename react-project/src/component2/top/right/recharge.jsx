import React from 'react'
import './recharge.css'
import mobile from '../../../assets/mobile.png'
import elcity from '../../../assets/elcity.png'
import dth from '../../../assets/dth.png'
import water from '../../../assets/water.png'
import gas from '../../../assets/gas.png'
import insurance from '../../../assets/insurance.png'

const Recharge = () => {
  return (
    <div className='recharge'>
      <div className="p1">
        <div className="img">
          <img src={mobile} />
        </div>
        <p className='label1'>Mobile</p>
      </div>
      <div className="p1">
        <div className="img">
          <img src={elcity} />
        </div>
        <p className='label1'>Electricity</p>
      </div>
      <div className="p1">
        <div className="img">
          <img src={dth}/>
        </div>
        <p className='label1'>DTH</p>
      </div>
      <div className="p1">
        <div className="img">
          <img src={water} />
        </div>
        <p className='label1'>Water</p>
      </div>
      <div className="p1">
        <div className="img">
          <img src={gas} />
        </div>
        <p className='label1'>Gas</p>
      </div>
      <div className="p1">
        <div className="img">
          <img src={insurance} className='icon'/>
        </div>
        <p className='label1'>Insurance</p>
      </div>
    </div>
  )
}

export default Recharge
