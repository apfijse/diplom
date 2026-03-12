
import Link from 'next/link';
import Image from 'next/image';

export default function FeaturedBanner() {
  return (
    <section className="w-full py-10">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-[#DB4444] rounded-sm" />
        <span className="text-[#DB4444] font-bold text-sm">Featured</span>
      </div>
      
      <h2 className="text-3xl md:text-4xl font-semibold tracking-wider mb-8">
        New Arrival
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
 
        <Link 
          href="/product/5a5ea521-e2a7-474f-b484-a3a49beee654"
          className="col-span-1 md:col-span-2 row-span-2 bg-[#0D0D0D] text-white p-8 rounded-lg relative group min-h-[400px]"
        >
          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent z-10" />
          <Image 
            src="/img/baners/Frame 684 (1).png" 
            alt="PlayStation 5"
            fill
            className="object-cover"
            
          />
          <div className="absolute bottom-8 left-8 z-20">
            <h3 className="text-2xl font-bold mb-2">PlayStation 5</h3>
            <p className="text-gray-300 mb-4 max-w-[250px]">
              Black and White version of the PS5 coming out on sale.
            </p>
            <span className="text-white font-medium border-b-2 border-white pb-1 group-hover:text-[#DB4444] group-hover:border-[#DB4444] transition-colors">
              Shop Now 
            </span>
          </div>
        </Link>


        <Link 
          href="/ViewAll?category=women"
          className="col-span-1 bg-[#0D0D0D] md:col-span-2 text-white px-6 rounded-lg relative group overflow-hidden min-h-[190px]"
        >
          <Image 
            src="/img/baners/Frame 685.png" 
            alt="Women's Collections"
            width={500}
            height={200}

          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent z-10" />
          <div className="absolute bottom-4 left-4 z-20">
            <h3 className="text-xl font-bold mb-1">Women's Collections</h3>
            <p className="text-gray-300 text-sm mb-2 max-w-[200px]">
              Featured women collections that give you another vibe.
            </p>
            <span className="text-white text-sm font-medium border-b-2 border-white pb-1 group-hover:text-[#DB4444] group-hover:border-[#DB4444] transition-colors">
              Shop Now 
            </span>
          </div>
        </Link>

        <Link 
          href="/ViewAll?category=perfume"
          className="col-span-1 bg-[#0D0D0D] text-white p-6 rounded-lg relative group overflow-hidden min-h-[190px]"
        >
          <Image 
            src="/img/baners/69-694768_amazon-echo-png-clipart-transparent-amazon-echo-png 1.png" 
            alt="Perfume"
            width={200}
            height={200}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent z-10" />
          <div className="absolute bottom-4 left-4 z-20">
            <h3 className="text-xl font-bold mb-1">Speakers</h3>
            <p className="text-gray-300 text-sm mb-2 max-w-[200px]">
              Amazon wireless speakers
            </p>
            <span className="text-white text-sm font-medium border-b-2 border-white pb-1 group-hover:text-[#DB4444] group-hover:border-[#DB4444] transition-colors">
              Shop Now 
            </span>
          </div>
        </Link>


        <Link 
          href="/ViewAll?category=speakers"
          className="col-span-1 bg-[#0D0D0D] text-white p-6 rounded-lg relative group overflow-hidden min-h-[190px]"
        >
          <Image 
            src="/img/baners/652e82cd70aa6522dd785109a455904c.png" 
            alt="Speakers"
            width={200}
            height={200}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent z-10" />
          <div className="absolute bottom-4 left-4 z-20">
            <h3 className="text-xl font-bold mb-1">Perfume </h3>
            <p className="text-gray-300 text-sm mb-2 max-w-[200px]">
              GUCCI INTENSE OUD SPF50+
            </p>
            <span className="text-white text-sm font-medium border-b-2 border-white pb-1 group-hover:text-[#DB4444] group-hover:border-[#DB4444] transition-colors">
              Shop Now 
            </span>
            
          </div>
        </Link>
      </div>
    </section>
  );
}