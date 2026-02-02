import React from 'react'
import './body.css'
import salad from '../../assets/salad.jpg'
import salad2 from '../../assets/salad2.jpg'
import chicken from '../../assets/chicken.jpg'
import Button from '../button/button'
import Button1 from '../button/button1'

const Body = () => {
  return (
    <div className='body'>
      <div className="box1">
        <div className="image1">
          <img src={salad} />
          </div>
        <label className="label1">BEAN SALAD</label>
        <p className="price1">£20.00</p>
        <p className="desri1">Sed vulputate vestibulum leo,sed vulputate ipsum rutrum ut. Etiam...</p>
      <Button />
      </div>
      <div className="box2">
        <div className="image2">
          <img src={salad2} />
          </div>
        <label className="label1">GARDEN SALAD</label>
        <p className="price2">£30.00</p>
        <p className="desri1">Aenean lorem augue, volutpat vitae pulvinar at, tristique vel lectus....</p>
      <Button1 />
      </div>
      <div className="box3">
        <div className="image3">
          <img src={chicken} />
          </div>
        <label className="label1">FRIED CHICKEN WINGS</label>
        <p className="price1">£6.00</p>
        <p className="desri1">Cras suscipt magna eget turpis tristique, at tincidunt lacus mollis...</p>
      <Button />
        
      </div>
      
    </div>
    
  )
}

export default Body
