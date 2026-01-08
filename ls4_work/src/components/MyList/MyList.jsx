import { useEffect, useState } from "react"
import axios from "axios"
import "./style.css"
import CardProduct from "../CardProduct/CardProduct.jsx";

const MyList = () => {

  const [list_products, set_list_products] = useState([]);
  const [isModified, setIsModified] = useState(false)

const get_products_fn = async () => {
    const result = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    )
    console.log(result.data);
    
    set_list_products(result.data);
    setIsModified(false); 
}

  const deleteCard = (id) => {
    set_list_products(prev =>
      prev.filter(item => item.id !== id)
    )
    setIsModified(true)
  }
  useEffect(() => {
    get_products_fn()
  }, [])

  return (
    <div className="main_list">
        <h1>Список миллиардеров</h1>
        {isModified && (
          <button className="refresh_btn" onClick={get_products_fn}>
            <img src="https://cdn-icons-png.flaticon.com/512/2805/2805355.png" alt="refresh" />
          </button>
        )}
        {list_products.map((item) =>{
            return <CardProduct item = {item} key = {item.id}  deleteCard={deleteCard} />
        })}
    </div>
  )

};

export default MyList