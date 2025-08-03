import React from 'react'

const Navbar = () => {
  const handleClick = () => {
    
    window.open("https://github.com/RushiBhagat1/", "_blank");
  
  }
  return (
    <nav className='bg-slate-800 text-white'>
      <div className='mycontainer flex justify-between items-center px-4 py-5 h-20'>
      
       <div className="logo font-bold text-white text-2xl">
        <span className="text-green-500">&lt;</span>
              Pass 
         <span className="text-green-500">Op /&gt;</span>
        </div>

          <button className='bg-green-500 flex items-center justify-between my-5 rounded-full ring-slate-50 ring-2' onClick={handleClick}>
              <img className='invert p-1 w-10'  src="/icons/git.png" alt="github logo" />
              <span className='font-bold px-2'>GitHub</span>
          </button>
          
       </div>
    </nav>
  )
}

export default Navbar
