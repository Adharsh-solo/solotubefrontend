import React from 'react'
import poster from '../assets/main.jpg'
import './Banner.css'
function Banner() {
  return (
    <div className='banner'> 
     <div className='banner-poster'>  
        <img src={poster}/>
      </div> 
      <div className='banner-content'>
         <h1>Stranger Things</h1>
         <p>In a quiet town, a young boy’s disappearance uncovers secret experiments, supernatural forces,<br></br> and an extraordinary girl with mysterious powers—changing everything forever.</p>
      </div>
      <div className='banner-buttons'>
        <button className='button1'>PLAY</button>
        <button className='button2'>MORE INFO</button>
        </div>      
    </div>
  )
}

export default Banner