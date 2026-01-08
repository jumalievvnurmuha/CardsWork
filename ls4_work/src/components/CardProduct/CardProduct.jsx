import React from 'react'
import "./style.css"

const CardProduct = ({ item, deleteCard }) => {

  const handleDelete = (e) => {
    e.stopPropagation()
    deleteCard(item.id)
  }

  return (
    <div>
        <div onClick={() => {console.log(item)}} className='card_person'>
            <div>
                <h5>{item.name}</h5>
                <h6>company: {item.company.name}</h6>
                <h6 className='person_number'>call: {item.phone}</h6>
            </div>
            <div className='rob_btn'>
                <button onClick={handleDelete}>Ограбить</button>
            </div>
        </div>
    </div>
 
  )
}

export default CardProduct