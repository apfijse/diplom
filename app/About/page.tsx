
import Advantag from "@/components/about/Advantag";
import Footer from "@/components/general/Footer";
import Header from "@/components/general/Header";
import Slider from "@/components/about/slider";
import Image from "next/image";


export default function About() {
    return (
      <div className="">
        <Header></Header>
        <div className="2xl:max-w-360 2xl:mx-auto px-15 xl:px-35">
            <p className="pt-20 leading-1">Home / <span>About</span></p>
            <div className="flex flex-col-reverse md:flex-row gap-11 mb-35 text-[12px] lg:text-[14px] xl:text-[16px]">
                <div className="flex flex-col justify-center flex-1">
                  <h1 className="lg:mb-5 xl:mb-10 text-[40px] xl:text-6xl font-bold">Our Story</h1>
                  <p className="mb-6">Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
                  <p>Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
                </div>
                <div className="img pt-5">
                  <Image src="/img/Side Image.png" alt="happy women" width={705} height={609} className="w-full"></Image>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-35  xl:grid-cols-4">
              <div className="border-2 border-gray-400 p-7.5 hover:bg-amber-600 hover:scale-110 transition duration-500 ease-in-out">
                <Advantag imgUrl="/img/icon_shop.png" text="10.5k" title="Sallers active our site" />
              </div>
              <div className="border-2 border-gray-400 p-7.5 hover:bg-amber-600 hover:scale-110 transition duration-500 ease-in-out">
                <Advantag imgUrl="/img/Group.png" text="33k" title="Mopnthly Produduct Sale" />
              </div>
              <div className="border-2 border-gray-400 p-7.5 hover:bg-amber-600 hover:scale-110 xl:order-3 transition duration-500 ease-in-out">
                <Advantag imgUrl="/img/Icon-Shopping bag.png" text="45.5k" title="Customer active in our site" />
              </div>
              <div className="border-2 border-gray-400 p-7.5 hover:bg-amber-600 hover:scale-110 xl:order-4 transition duration-500 ease-in-out">
                <Advantag imgUrl="/img/Group.png" text="25k" title="Anual gross sale in our site" />
              </div>
            </div>
            
            <Slider></Slider>

            <div className="flex w-full justify-center gap-22 mb-35 flex-col sm:flex-row">
              <Advantag imgUrl="/img/icons/icon-delivery.png" text="FREE AND FAST DELIVERY" title="Free delivery for all orders over $140"></Advantag>
              <Advantag imgUrl="/img/icons/Icon-Customer service.png" text="24/7 CUSTOMER SERVICE" title="Friendly 24/7 customer support"></Advantag>
             <Advantag  imgUrl="/img/icons/Icon-secure.png" text="MONEY BACK GUARANTEE" title="We return money within 30 days"></Advantag>
            </div>
        </div>
      <Footer></Footer>
      </div>
    );
  }