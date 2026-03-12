import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import Categories from "@/components/home/Categories";
import BestMounth from "@/components/home/BestMounth";
import BestSale from "@/components/home/ProductSale/SalesQer";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import FeaturedBanner from "@/components/home/baneres/Baner";
import CategoryMenu from "@/components/home/tags";
import BannerSlider from "@/components/home/baneres/BanerGoodes";
import Products from "@/components/home/twoRows/getProduct";
import Advantag from "@/components/about/Advantag";



export default async function Home() {
  
  const supabase = await createClient(); 
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/Login");
  }

  return (
    <div>
      <Header></Header>
      <div className="px-15 xl:px-35">
        <div className="flex  mt-10 gap-5">
          <div className="border-r border-black">
          <CategoryMenu></CategoryMenu>
          </div>
          
          <div className="w-full lg:block hidden">
          <BannerSlider></BannerSlider>
          </div>
        </div>
        <div>
          <div className="pt-5">
            <BestSale></BestSale>
          </div>
        </div>
          <div>
            <Categories></Categories>
          </div>
          <div>
            <BestMounth></BestMounth> 
          </div>
          <div>
            <Products></Products>
          </div>
          <div className="pb-35">
            <FeaturedBanner></FeaturedBanner>
          </div>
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
