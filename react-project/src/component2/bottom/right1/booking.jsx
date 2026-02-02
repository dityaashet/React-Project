import React from 'react'
import './booking.css'
import plane from '../../../assets/plane.png'
import bus from '../../../assets/bus.png'
import train from '../../../assets/train.png'
import hotel from '../../../assets/hotel.png'
import car from '../../../assets/car.png'

const Booking = () => {
  return (
    <div className='booking'>
      <div className="p2">
        <div className="img2">
          <img src={plane} />
        </div>
        <p className='label2'>Flight</p>
        <p className='green'>Powered By Easemytrip.com</p>
      </div>
        <div className="p2">
        <div className="img2">
          <img src={bus} />
        </div>
        <p className='label2'>Bus</p>
        <p className='green'>Affordable</p>
      </div>
        <div className="p2">
        <div className="img2">
          <img src={train} />
        </div>
        <p className='label2'>Train</p>
      </div>
        <div className="p2">
        <div className="img2">
          <img src={hotel} />
        </div>
        <p className='label2'>Hotel</p>
        <p className='green'>Budget-friendly Stay</p>
      </div>
        <div className="p2">
        <div className="img2">
          <img src={car} />
        </div>
        <p className='label2'>Car Rentals</p>
        <p className='green'>Drive Easy</p>
      </div>
      
    </div>
  )
}

export default Booking
