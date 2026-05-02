

const Buttons = ({ text,className,onClick }) => {
  return (
    <div>
      <button className={className} onClick={onClick}>
        {text}
      </button>
    </div>
  )
}

export default Buttons
