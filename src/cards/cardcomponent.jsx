import cardsData from './index_card'
import './index_card.css'
<cardsData/>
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