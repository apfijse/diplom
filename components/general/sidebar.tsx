import Image from "next/image"
import Link from "next/link"

interface SidebarProps {
  toggleBurger: () => void;
  isActive: boolean;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  handleSearch: () => void;
}

export default function Sidebar({ toggleBurger, isActive, searchQuery, setSearchQuery, handleSearch }: SidebarProps) {
  return (
    <div className={` 
      min-h-screen sm:w-80 bg-amber-100 fixed top-0 right-0 z-50 
      transition-all duration-300 ease-in-out transform will-change-transform w-full
      ${isActive ? "translate-x-0" : "translate-x-full "}
    `}>
      <div className="flex justify-end w-full pr-10 pt-10">
        <button onClick={toggleBurger} className="relative w-10 h-10">
          <span className="absolute block w-full h-1 bg-black top-1/2 left-0 transform -translate-y-1/2 rotate-45"></span>
          <span className="absolute block w-full h-1 bg-black top-1/2 left-0 transform -translate-y-1/2 -rotate-45"></span>
        </button>
      </div>

      <nav className="p-4 text-center">

        <div className="relative mb-6 px-4 block sm:hidden">
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white h-10 w-full pr-10 pl-4 py-2 rounded-lg outline-none border border-gray-200" 
            placeholder="Search..."
          />
          <div 
            onClick={handleSearch}
            className="absolute inset-y-0 right-4 flex items-center justify-center w-10 cursor-pointer"
          >
            <Image src="/img/Component2.png" alt="search" width={20} height={20} />
          </div>
        </div>


        <Link href="/" className="block py-2 hover:bg-gray-400">Home</Link>
        <Link href="/Contact" className="block py-2 hover:bg-gray-400">Contact</Link>
        <Link href="/About" className="block py-2 hover:bg-gray-400">About</Link>
        <Link href="/SignUp" className="block py-2 hover:bg-gray-400">Sign Up</Link>

        <div className="sm:hidden border-t border-gray-300 mt-4 pt-4">
          <Link href="/Favor" className="block py-2 hover:bg-gray-400">Favorites</Link>
          <Link href="/Cart" className="block py-2 hover:bg-gray-400">Shop Cart</Link>
          <Link href="/profile" className="block py-2 hover:bg-gray-400">Account</Link>
        </div>
      </nav>
    </div>
  )
}