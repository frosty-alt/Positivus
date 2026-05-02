import React from 'react'
import './header.css';
import Illustration from './assets/Illustration.svg';
import logotypes from './assets/logotypes.svg';
import Button from './button.jsx';
const Header = (text,className) => {
  return (
    <div className='main-head'>

      {/* Hero: text left, illustration right */}
      <div className='hero-section'>
        <header className='main-line'>
          <div className='header-title'>
            <span>Navigating the</span>
            <span>digital landscape</span>
            <span>for success</span>
          </div>
          <p className='header-description'>
            Our digital marketing agency helps businesses
            grow and succeed online through a range of
            services including SEO, PPC, social media marketing,
            and content creation.
          </p>
          <Button className='header-button'  text="Book a consultation" />
        
        </header>

        <img className='Illustration' src={Illustration} alt="Illustration" />
      </div>

      {/* Logos row */}
      <div className='logotypes'>
        <img src={logotypes} alt="logotypes" />
      </div>

      {/* Services section */}
      <div className='line'>
        <h1 className='header-partners'>Services</h1>
        <p>At our digital marketing agency, we offer a range of services to<br/>
        help businesses grow and succeed online. These services include:</p>
      </div>

    </div>
  )
}

export default Header;
