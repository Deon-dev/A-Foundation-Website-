import React from 'react'
import { Link } from "react-router-dom";

function Button({value, to="/donate", style}) {
    return (
        <Link to={to}>
            <button 
                style={style}
                type="button"
                className='bg-amber-500 px-12 py-3 rounded-2xl text-white cursor-pointer'
            >
                {value}
            </button>
        </Link>
    )
}

export default Button