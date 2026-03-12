import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-amber-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 px-6 md:px-8 lg:px-11 py-20 max-w-7xl mx-auto">

        <div className="xl:col-span-1 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <span className="text-2xl font-bold">Exclusive</span>
            <span className="text-lg font-semibold">Subscribe</span>
            <span className="text-sm opacity-90">Get 10% off your first order</span>
          </div>
          <div className="mt-2">
            <div className="relative max-w-xs">
              <input 
                placeholder="Enter your email" 
                className="border border-amber-50 bg-transparent px-4 py-3 rounded-lg placeholder-amber-50/70 w-full focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-amber-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-xl font-semibold">Support</span> 
          <div className="flex flex-col gap-4 text-sm">
            <address className="not-italic hover:text-amber-200 cursor-pointer transition-colors">
              111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
            </address>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">exclusive@gmail.com</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">+88015-88888-9999</a>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-xl font-semibold">Account</span> 
          <div className="flex flex-col gap-4 text-sm">
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Login / Register</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Cart</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Wishlist</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Shop</a>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-xl font-semibold">Quick Link</span> 
          <div className="flex flex-col gap-4 text-sm">
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Privacy Policy</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Terms Of Use</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">FAQ</a>
            <a className="hover:text-amber-200 cursor-pointer transition-colors">Contact</a>
          </div>
        </div>
        <div className="col-span-2 xl:col-span-1 flex flex-col gap-6">
          <span className="text-lg font-semibold">Download App</span>
          <div>
            <span className="text-sm">Save $3 with App New User Only</span>
            <div className="flex gap-4 mt-3 flex-col sm:flex-row">
              <div>
                <Image 
                  src="/img/Qr Code.png" 
                  alt="QR code" 
                  width={80} 
                  height={80}
                  className="w-20 h-20"
                />
              </div>
              <div className="flex flex-col gap-2">
                <a href="/a" className="block">
                  <Image 
                    src="/img/GooglePlay.png" 
                    alt="link to play market app" 
                    width={110} 
                    height={40}
                    className="h-10 w-auto"
                  />
                </a>
                <a href="/a" className="block">
                  <Image 
                    src="/img/AppStore.png" 
                    alt="link to AppStore app" 
                    width={110} 
                    height={40}
                    className="h-10 w-auto"
                  />
</a>
              </div>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="hover:opacity-80 cursor-pointer">
              <Image 
                src="/img/media/Icon-Facebook.png" 
                alt="Link to company facebook" 
                width={24} 
                height={24}
              />
            </div>
            <div className="hover:opacity-80 cursor-pointer">
              <Image 
                src="/img/media/Icon-Twitter (1).png" 
                alt="Link to company twitter" 
                width={24} 
                height={24}
              />
            </div>
            <div className="hover:opacity-80 cursor-pointer">
              <Image 
                src="/img/media/Icon-instagram (1).png" 
                alt="Link to company instagram" 
                width={24} 
                height={24}
              />
            </div>
            <div className="hover:opacity-80 cursor-pointer">
              <Image 
                src="/img/media/Icon-Linkedin (1).png" 
                alt="Link to company linkedin" 
                width={24} 
                height={24}
              />
            </div>
          </div>
        </div>
        </div>
    </footer>
  );
}