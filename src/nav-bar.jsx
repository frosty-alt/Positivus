import  './navbar.css'
import Navbarbutton from './buttons/navbar_button.jsx'
import icon from './assets/icon.svg'
function Nav_bar(props) {
  return (
    <nav className='nav-bar'>
    

        <ul className='nav-links'>
            <img className="logo" src={icon} alt="logo" /> 
            <div className='nav-items'>
            <li><a href='#' className='About us'>About us</a></li>
            <li><a href='#' className='Services'>Services</a> </li>
            <li><a href='#' className='Use Cases'>Use Cases</a></li>
            <li><a href='#' className='Pricing'>Pricing</a></li>
            <li><a href="#" className='Blog'>Blog</a></li>
            <li><Navbarbutton /></li>
            </div>
        </ul>
    </nav>
  );
     }
     export default Nav_bar;

