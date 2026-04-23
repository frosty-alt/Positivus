/*import './Template_card.css'
const Cards = ({image, title, background_color}) =>{ return (
        <div className="cards" style={{ backgroundColor: background_color }}>
            <h3>{title}</h3>
            <img src={image} alt={title} className='card-image' />
            <a href="#" className="card-button">Learn more</a>
        </div>
    );} export default Cards;*/

   
import First_card_img from '../assets/First_card_img.svg' 
import Second_card_img from '../assets/Second_card_img.svg'
import Third_card_img from '../assets/Third_card_img.svg'
import Fourth_card_img from '../assets/Fourth_card_img.svg'
import Fifth_card_img from '../assets/Fifth_card_img.svg' 
import Sixth_card_img from '../assets/sixth_card_img.svg'
import './index_card.css'

const cardsData = [
  { id: 1, image: First_card_img,  title: "Search engine \n optimization", linkText:'Learn more ' , backgroundColor: "	#F3F3F3" , titleBackgroundColor: "#B9FF66" },
  { id: 2, image: Second_card_img, title: "Pay-Per-Click \n Advertising",  linkText:  'Learn more',  backgroundColor: "#B9FF66" , titleBackgroundColor: "#FFFFFF" },
  { id: 3, image: Third_card_img,  title: "Social Media \n Marketing",         linkText:'Learn more',        backgroundColor: "#000000" , titleBackgroundColor: "#FFFFFF" },
  { id: 4, image: Fourth_card_img, title: "Email \n Marketing", linkText: 'Learn more' , backgroundColor: "#F3F3F3" , titleBackgroundColor: "#B9FF66" },
  { id: 5, image: Fifth_card_img,  title: "Content \n Creation",   linkText:'Learn more',   backgroundColor: "#B9FF66" , titleBackgroundColor: "#FFFFFF" },
  { id: 6, image: Sixth_card_img,  title: "Analytics and \n Tracking",  linkText:'Learn more',    backgroundColor: "#000000" , titleBackgroundColor: "#B9FF66" },
]
const Card = ({ image, title, backgroundColor, linkText ,titleBackgroundColor}) => {
  return (
    <div className="card" style={{ backgroundColor }}>
        <div className='card-left'>
     <div className='card-title' style={{ backgroundColor: titleBackgroundColor }}>{title}</div>
        <a href="#" className="card-link">{linkText} </a>
     </div>
      <img src={image} alt={title} className='card-image' />
      
    </div>
  )
}
const Cards = () => {
  return (
    <div className="cards-container">
      {cardsData.map((card) => (
        <Card
          key={card.id}
          image={card.image}
          title={card.title}
          backgroundColor={card.backgroundColor}
          linkText={card.linkText}
          titleBackgroundColor={card.titleBackgroundColor}
        />
      ))}
    </div>
  )
}

export default Cards;