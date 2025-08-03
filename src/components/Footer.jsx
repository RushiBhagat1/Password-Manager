import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 flex justify-center items-center text-white flex-col '>
         <div className="logo font-bold text-white text-2xl">
             <span className="text-green-500">&lt;</span>
              Pass 
             <span className="text-green-500">Op /&gt;</span>
         </div>
         <div>© 2025 Password Manager. All rights reserved.</div>
         <div className='flex p-'>
            created with <img className='h-5 mx-2 my-1' src="icons/heart.png" alt="" />  by <a className='text-blue-300 font-semibold mx-1' href="https://www.linkedin.com/in/rushikesh-b-a7b273266/" target="_blank"> @ Rushikesh</a>
         </div>
    </div>
  )
}

export default Footer


