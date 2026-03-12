"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BannerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev + 1 > 2) {
          return 0;
        } else {
          return prev + 1;
        }
      });
    }, 5000);
    
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => {
      if (prev + 1 > 2) {
        return 0; 
      } else {
        return prev + 1; 
      }
    });
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => {
      if (prev - 1 < 0) {
        return 2; 
      } else {
        return prev - 1; 
      }
    });
  };

  return (
    <div className="relative  h-[400px]  overflow-hidden bg-black">
      <div className="flex transition-transform duration-700 h-full" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        <Link
          href="/product/8b58de9c-3611-45f6-a000-6ab83066a498" className="w-full h-full flex shrink-0 relative  bg-black" >
          <div className="flex items-center px-16 ">
            <div className="text-white max-w-md text-left">
              <h3 className="text-3xl xl:text-xl font-bold mb-2">iPhone 14 Series</h3>
              <p className="text-lg text-gray-200 mb-4">Up to 10% off Voucher</p>
              
              <div className="inline-flex items-center gap-2 text-lg font-medium border-b-2 border-white  ">
                Shop Now
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2  z-20 right-16">
            <Image
              src="/img/banerGoodes/hero_endframe__cvklg0xk3w6e_large 2.png"
              alt="iPhone 14 Series"
              width={300}
              height={300}
              className="object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </Link>


       <Link
          href="/product/4bfaa36e-5e24-4965-aaf9-b7e4b3e1d88b"
          className="w-full h-full flex shrink-0 relative  bg-black"
        >
          <div className="absolute inset-0 flex items-center justify-end px-16 z-20">
            <div className="text-white max-w-md text-right">
              <h3 className="text-3xl xl:text-xl font-bold mb-2">Samsung Galaxy S23</h3>
              <p className="text-xl text-gray-200 mb-4">Save 15% Today</p>
              
              <div className="inline-flex items-center gap-2 text-lg font-medium border-b-2 border-white pb-1 flex-row-reverse ">
                Shop Now
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2  z-15 left-10">
            <Image
              src="/img/banerGoodes/hero_endframe__cvklg0xk3w6e_large 2.png"
              alt="Samsung Galaxy S23"
              width={300}
              height={300}
           
            />
          </div>
        </Link>


        <Link
          href="/product/5cf496fa-4afd-439f-b0c1-b384d1ce6e41"
          className="w-full h-full flex shrink-0 relative group bg-black"
        >
   
          <div className="absolute inset-0 flex items-center px-16 z-20">
            <div className="text-white max-w-md">
              <h3 className="text-3xl xl:text-xl font-bold mb-2">MacBook Pro M3</h3>
              <p className="text-xl text-gray-200 mb-4">Free Delivery</p>
              
              <div className="inline-flex items-center gap-2 text-lg font-medium border-b-2 border-white pb-1 ">
                Shop Now
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2  z-15 right-10">
            <Image
              src="/img/banerGoodes/hero_endframe__cvklg0xk3w6e_large 2.png"
              alt="MacBook Pro M3"
              width={300}
              height={300}
            />
          </div>
        </Link>
      </div>

      <div className="absolute bottom-6 left-1/2 translate-x-1/2 flex gap-2 z-30">
        <button
          onClick={() => goToSlide(0)}
          className={`w-3 h-3 rounded-full transition-all ${
            currentSlide === 0
              ? "bg-[#DB4444] border-2 border-white " 
              : "bg-white/50 hover:bg-white/80"
          }`}
        />
        <button
          onClick={() => goToSlide(1)}
          className={`w-3 h-3 rounded-full transition-all ${
            currentSlide === 1
              ? "bg-[#DB4444] border-2 border-white " 
              : "bg-white/50 hover:bg-white/80"
          }`}
        />
        <button
          onClick={() => goToSlide(2)}
          className={`w-3 h-3 rounded-full transition-all ${
            currentSlide === 2
              ? "bg-[#DB4444] border-2 border-white " 
              : "bg-white/50 hover:bg-white/80"
          }`}

        />
      </div>

      <button
        onClick={() => prevSlide()}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10  rounded-full flex items-center justify-center text-white text-2xl z-10"
      >
        ←
      </button>
      <button
        onClick={() => nextSlide()}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10  rounded-full flex items-center justify-center text-white text-2xl z-10 "
      >
        →
      </button>
    </div>
  );
}