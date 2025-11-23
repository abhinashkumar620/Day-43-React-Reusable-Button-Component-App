import React from 'react'
import { FiLoader } from "react-icons/fi";
const Button = ({ children, theme = 'primary', size = 'lg', onClick = () => null,loading=false }) => {

    const themeSet = {
        primary: 'bg-blue-600 flex justify-center items-center gap-1 hover:bg-blue-700 text-white active:scale-90 duration-300',      // Bootstrap primary: #0d6efd
        secondary: 'bg-gray-600 flex justify-center items-center gap-1 hover:bg-gray-700 text-white active:scale-90 duration-300',    // Bootstrap secondary: #6c757d
        success: 'bg-green-600 flex justify-center items-center gap-1 hover:bg-green-700 text-white active:scale-90 duration-300',    // Bootstrap success: #198754
        danger: 'bg-red-600 flex justify-center items-center gap-1 hover:bg-red-700 text-white active:scale-90 duration-300',         // Bootstrap danger: #dc3545
        warning: 'bg-yellow-400 flex justify-center items-center gap-1 hover:bg-yellow-500 text-black active:scale-90 duration-300',  // Bootstrap warning: #ffc107
        info: 'bg-sky-500 flex justify-center items-center gap-1 hover:bg-sky-600 text-white active:scale-90 duration-300',           // Bootstrap info: #0dcaf0
        dark: 'bg-gray-900 flex justify-center items-center gap-1 hover:bg-gray-800 text-white active:scale-90 duration-300',         // Bootstrap dark: #212529
    };



    const sizeSet = {
        sm: 'px-3 py-1.5 rounded text-sm',
        md: 'px-4 py-2 rounded-md text-base',
        lg: 'px-5 py-3 rounded-lg text-lg',
    };


    return (
        <>
            <button
                className={`${themeSet[theme]} ${sizeSet[size]}`}
                onClick={onclick}
                disabled={loading}
            >
            {
                loading &&
                <FiLoader className='animate-spin ' />
            }
                {children}

            </button>



        </>
    )
}

export default Button
