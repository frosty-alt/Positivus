import  './nav-bar.css'
import Buttons  from '../button.jsx'
import icon from '../assets/icon.svg'
function Nav_bar(props) {
  return (
    <nav className='nav-bar'>
    
       <img className="logo" src={icon} alt="logo" /> 
        <ul className='nav-links'>

            <div className='nav-items'>
            <li><a href='#' className='About-us'>About us</a></li>
            <li><a href='#' className='Services'>Services</a> </li>
            <li><a href='#' className='Use-Cases'>Use Cases</a></li>
            <li><a href='#' className='Pricing'>Pricing</a></li>
            <li><a href="#" className='Blog'>Blog</a></li>
            <Buttons className="Nav_button" text="Contact Us" />
            </div>
        </ul>
    </nav>
  );
     }
export default Nav_bar

