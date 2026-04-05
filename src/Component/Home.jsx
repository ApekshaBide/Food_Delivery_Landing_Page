import React from 'react'
import Navbar from './Navbar'
import banner_background from '../assets/home-banner-background.png'
import banner_image from '../assets/home-banner-image.png'
import { IoArrowRedoSharp } from "react-icons/io5";

const Home = () => {
  return (
    <div className='home-container' id='home'>
      <Navbar/>
      <div className='home-banner-container'>
        <div className='home-banner-image-container'>
          <img src={banner_background} alt="Background Image" />
        </div>
        
      
      <div className='home-text-section'>
        <h1 className='primary-heading'>Your Favourite Food Delivered Hot & Fresh</h1>
        <p className='primary-text'>Healthy swithcer chefs do all the prep work,like peeding, chopping and marinating, so you can cook a </p>
        <button className='secondary-button'>Order Now<IoArrowRedoSharp /></button>
      </div>
      <div className='home-image-section'>
        <img src={banner_image} alt="Banner Image" />
      </div>
      </div>
    </div>
  )
}

export default Home
