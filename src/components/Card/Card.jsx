import React from 'react'
// import Dummy from '../../../public/Images/Dummy.jpeg'
import { MdAddShoppingCart } from "react-icons/md";

const Card = ({id,features,brand, price, imageUrl}) => {
  return (
   <>
   <div className="h-100 w-60 border-2 border-gray-300 rounded-lg p-4 m-4">
    {/* <img src={imageUrl} alt="Product Image"/> */}
    <img src={imageUrl} alt="Product Image" className="w-full h-48 object-cover rounded-lg mb-2"/>
    <h2 className="text-xl font-bold mb-2">{brand}</h2>
    <p className="text-gray-700 mb-4">{features}</p>
    <div className="flex justify-between items-center">
        <span className="text-lg font-semibold">{price}</span>
        <MdAddShoppingCart className="text-xl cursor-pointer" />
    </div>
    
   </div>
   </>
  )
}

export default Card
