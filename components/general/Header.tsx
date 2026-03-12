"use client"

import Link from "next/link";
import Image from "next/image"
import Burger from "./burger";
import Sidebar from "./sidebar";
import { useEffect, useState, useRef } from "react";
import SaleionBanner from "./saleBaner";
import { createClient } from "@/utils/supabase/client";

export default function Header() {
  const [isActive, setIsActive] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null); 
  const searchRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleBurger = () => {
    setIsActive(isActive => !isActive);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Ошибка при выходе:", error.message);
    } else {
      setIsProfileOpen(false);
      window.location.href = "/Login"; 
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    const { data, error } = await supabase
      .from('Product')
      .select(`
        id, 
        name, 
        price, 
        Img_logo,
        product_sale (
          percent,
          Sale (end_date, created_at)
        )
      `)
      .ilike('name', `%${searchQuery}%`);

    if (!error && data) {
      setSearchResults(data);
      setShowResults(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getActiveSale = (product: any) => {
    const now = new Date().toISOString();
    return product.product_sale?.find((sale: any) => 
      sale.Sale?.created_at <= now && 
      sale.Sale?.end_date >= now
    );
  };

  return (
    <header className="flex-col sticky top-0 bg-white z-100">
      <SaleionBanner />
      <div className="flex justify-between pt-5 xl:pt-10 items-center px-10 lg:px-15 xl:px-32.5">
        <h2 className="font-bold text-2xl">Exclusive</h2>
        
        <nav className="min-w-80 hidden justify-between lg:flex">
          <Link href="/" className="text-poppins">Home</Link>
          <Link href="/Contact">Contact</Link>
          <Link href="/About">About</Link>
          <Link href="/SignUp">Sign Up</Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block" ref={searchRef}>
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => searchResults.length > 0 && setShowResults(true)}
              className="bg-gray-100 h-9.5 w-full pr-10 pl-4 py-2 rounded-lg outline-none" 
              placeholder="What are you looking for?"
            />
            <div 
              onClick={handleSearch}
              className="absolute inset-y-0 right-0 flex items-center justify-center w-10 cursor-pointer hover:opacity-70"
            >
              <Image src="/img/Component2.png" alt="search" width={24} height={24} />
            </div>


            {showResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border mt-2 rounded-lg shadow-xl z-50 p-2 max-h-96 overflow-y-auto">
                {searchResults.map((product) => {
                  const activeSale = getActiveSale(product);
                  const displayPrice = activeSale 
                    ? (product.price * (1 - activeSale.percent / 100)).toFixed(2)
                    : product.price;
                  
                  return (
                    <Link 
                      key={product.id} 
                      href={`/product/${product.id}`}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-md transition-colors"
                      onClick={() => setShowResults(false)}
                    >
                      <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={product.Img_logo || "/img/placeholder.png"}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="object-contain w-full h-full"
                          unoptimized
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{product.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#DB4444] font-semibold">
                            ${displayPrice}
                          </span>
                          {activeSale && (
                            <>
                              <span className="text-xs text-gray-400 line-through">
                                ${product.price}
                              </span>
                              <span className="text-xs bg-red-100 text-[#DB4444] px-1.5 py-0.5 rounded">
                                -{activeSale.percent}%
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            {showResults && searchQuery && searchResults.length === 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border mt-2 rounded-lg shadow-xl z-50 p-4 text-center text-gray-500">
                Товары не найдены
              </div>
            )}
          </div>

          <div className="hidden sm:flex gap-4 items-center">
            {user && (
              <>
                <Link href="/Favor">
                  <Image src="/img/heartsmall@2x.png" alt="favor" width={32} height={32} />
                </Link>
                
                <Link href="/Cart">
                  <Image src="/img/icons/Cart1.svg" alt="cart" width={32} height={32} />
                </Link>

                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className={`p-1 rounded-full transition-colors ${isProfileOpen ? 'bg-[#DB4444]' : ''}`}
                  >
                    <Image
                      src="/img/icons/user.svg"
                      alt="user"
                      width={32}
                      height={32}
                      className={isProfileOpen ? "invert" : ""}
                    />
                  </button>

                  {isProfileOpen && (
                    <div
                      className="absolute right-0 mt-2 w-56 rounded-lg shadow-2xl z-110 py-4 px-3 flex flex-col gap-1 backdrop-blur-lg border border-white/10"
                      style={{ background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.9) 100%)' }}
                    >
                      <Link href="/profile" className="flex items-center gap-3 text-white hover:bg-white/10 p-2 rounded-md transition-all text-sm group">
                        <Image src="/img/icons/user.svg" alt="" width={24} height={24} className="invert opacity-80 group-hover:opacity-100" />
                        <span>Manage My Account</span>
                      </Link>
                      <Link href="/Order" className="flex items-center gap-3 text-white hover:bg-white/10 p-2 rounded-md transition-all text-sm group">
                        <Image src="/img/icons/user.svg" alt="" width={24} height={24} className="invert opacity-80 group-hover:opacity-100" />
                        <span>My Order</span>
                      </Link>
                      <Link href="/Review" className="flex items-center gap-3 text-white hover:bg-white/10 p-2 rounded-md transition-all text-sm group">
                        <Image src="/img/icons/user.svg" alt="" width={24} height={24} className="invert opacity-80 group-hover:opacity-100" />
                        <span>My Reviews</span>
                      </Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 text-white hover:bg-white/10 p-2 rounded-md transition-all text-sm group">
                        <Image src="/img/icons/user.svg" alt="" width={24} height={24} className="invert opacity-80 group-hover:opacity-100" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="block lg:hidden">
            <Burger toggleBurger={toggleBurger} />
          </div>
        </div>

        <Sidebar 
          toggleBurger={toggleBurger} 
          isActive={isActive} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSearch={handleSearch}
        />
      </div>
      <div className="border-b-2 mt-4"></div>
    </header>
  );
}