'use client'

interface BurgerProps {
  toggleBurger: () => void
}

export default function Burger({ toggleBurger }: BurgerProps) {
  return (
    <button 
      onClick={toggleBurger} 
      className="flex flex-col justify-between w-6 h-5 lg:hidden "
    >
      <div className="w-full h-0.5 bg-black"></div>
      <div className="w-full h-0.5 bg-black"></div>
      <div className="w-full h-0.5 bg-black"></div>

      
    </button>
  )
}