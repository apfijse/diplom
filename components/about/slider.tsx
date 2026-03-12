"use client"
import { useState } from "react";
import Workers from "./worker";
import Image from "next/image";

export default function Slider() {
    const workers = [
        {
            imgUrl: "/img/workers/Frame874.png",
            nameAndSurname: "Tom Cruise",
            ocupation: "Founder & Chairman",
            linkToX: "/asda",
            linkToInst: "/asdadad",
            linkToIn: "/asdadsda",
        },
        {
            imgUrl: "/img/workers/Frame 875.png",
            nameAndSurname: "Emma Watson",
            ocupation: "Managing Director",
            linkToX: "/asda",
            linkToInst: "/asdadad",
            linkToIn: "/asdadsda",
        },
        {
            imgUrl: "/img/workers/Frame 876.png",
            nameAndSurname: "Will Smith",
            ocupation: "Product Designer",
            linkToX: "/asda",
            linkToInst: "/asdadad",
            linkToIn: "/asdadsda",
        },
        {
            imgUrl: "/img/workers/Frame 875.png",
            nameAndSurname: "Emma Watson",
            ocupation: "Managing Director",
            linkToX: "/asda",
            linkToInst: "/asdadad",
            linkToIn: "/asdadsda",
        },
        {
            imgUrl: "/img/workers/Frame874.png",
            nameAndSurname: "Tom Cruise",
            ocupation: "Founder & Chairman",
            linkToX: "/asda",
            linkToInst: "/asdadad",
            linkToIn: "/asdadsda",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    
    const visibleCount = 3;
    const maxIndex = workers.length - visibleCount;
    
    const goToSlide = (index: number) => {
        if (isTransitioning) return;
        
        const newIndex = Math.max(0, Math.min(index, maxIndex));
        if (newIndex === currentIndex) return;
        
        setIsTransitioning(true);
        setCurrentIndex(newIndex);
        
        setTimeout(() => {
            setIsTransitioning(false);
        }, 300); 
    };
    
    const nextSlide = () => {
        if (currentIndex < maxIndex) {
            goToSlide(currentIndex + 1);
        }
    };
    
    const prevSlide = () => {
        if (currentIndex > 0) {
            goToSlide(currentIndex - 1);
        }
    };
    



    return (
        <div className="flex flex-col items-center justify-between mb-35 gap-8 2xl:px-12">
            <div className="flex items-center justify-center w-full gap-4 relative">
                <button 
                    onClick={prevSlide}
                    disabled={currentIndex === 0 || isTransitioning}
                    className={`absolute left-5 top-1/2 -translate-y-1/2 z-20 p-3 rounded-lg transition-all duration-300 ${
                        currentIndex === 0 || isTransitioning
                            ? "bg-gray-100  cursor-not-allowed opacity-50" 
                            : "bg-gray-200 hover:bg-gray-300 hover:scale-110"
                    }`}
                >
                    <Image src="/img/icons/icons_arrow-left.svg" alt="move to left" width={20} height={20}></Image>
                </button>
                

                <div className="overflow-hidden w-full">
                    <div 
                        className="flex gap-6 transition-transform duration-300 ease-in-out"
                        style={{ 
                            transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
                        }}
                    >
                        {workers.map((element, id) => (
                            <div 
                                key={id} 
                                className="shrink-0 w-[calc(33.333%-1rem)]"
                                style={{ flexBasis: `calc(${100 / visibleCount}% - 1rem)` }}
                            >
                                <Workers 
                                    imgUrl={element.imgUrl} 
                                    nameAndSurname={element.nameAndSurname}
                                    ocupation={element.ocupation} 
                                    linkToX={element.linkToX} 
                                    linkToInst={element.linkToInst} 
                                    linkToIn={element.linkToIn}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                

                <button 
                    onClick={nextSlide}
                    disabled={currentIndex === maxIndex || isTransitioning}
                    className={`absolute right-5 top-1/2 -translate-y-1/2 z-20 p-3 rounded-lg transition-all duration-300 ${
                        currentIndex === maxIndex || isTransitioning
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed opacity-50" 
                            : "bg-gray-200 hover:bg-gray-300 hover:scale-110"
                    }`}
                    aria-label="Next slide"
                >
                    <Image src="/img/icons/icons arrow-right.svg" alt="move to left" width={20} height={20}></Image>
                </button>
            </div>
            
            <div className="flex gap-2 mt-4">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        disabled={isTransitioning}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            currentIndex === index 
                                ? "bg-red-500 scale-125"
                                : "bg-gray-300 hover:bg-gray-400 hover:scale-110"
                        } ${isTransitioning ? "cursor-not-allowed opacity-50" : ""}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}