import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoCartOutline } from "react-icons/io5";
import { FaHome } from "react-icons/fa";

const Navbar = () => {

    const navigate = useNavigate()

    
    const handleChange = (e) => {
        navigate(e.target.value)
    }


  return (
    <nav className="flex justify-around bg-gray-600 items-center p-4">
        <Link to="/"><h1 className="font-bold text-white text-4xl p-6" ><FaHome /></h1></Link>
        <select className="text-white text-xl" defaultValue="" onChange={handleChange}>
            <option value="" disabled>Select a category</option>
            <option value="/earbuds">Earbuds</option>
            <option value="/watches">Watches</option>
            <option value="/glasses">Glasses</option>
        </select>
        <IoCartOutline className="text-white text-4xl"/>
    </nav>
    )
}

export default Navbar
