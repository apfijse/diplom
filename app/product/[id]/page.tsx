import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";
import Image from "next/image";
import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import FlashSales from "@/components/home/goodes";
import { Product, product_photoes, Review, product_category } from "@/lib/interfaces";

interface ReviewRate {
  rate: number;
}

let photosData: product_photoes | null = null;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from('Product')
    .select('*')
    .eq('id', id)
    .single() as { data: Product };

  if (!product) {
    notFound();
  }

  const getImageUrl = (url: string | null | undefined, defaultUrl: string = "/img/Без имени.jpg") => {
    if (!url || url.trim() === '') return defaultUrl;
    return url;
  };

  try {
    const { data } = await supabase
      .from('Product_photos')
      .select('img1, img2, img3, img4')
      .eq('product_id', id)
      .single() as { data: product_photoes };
    
    photosData = data;
  } catch (error) {
    console.log("Фото не найдены, используем заглушку");
  }
  
  const photos: product_photoes = {
    id: photosData?.id || "placeholder",
    img1: photosData?.img1 || "/img/Без имени.jpg",
    img2: photosData?.img2 || "/img/Без имени.jpg",
    img3: photosData?.img3 || "/img/Без имени.jpg",
    img4: photosData?.img4 || "/img/Без имени.jpg",
    product_Id: photosData?.product_Id || id,
  };


  const { data: reviewsData } = await supabase
    .from('Review')
    .select('rate')
    .eq('product_id', id) as { data: ReviewRate[] };


  const { data: { user } } = await supabase.auth.getUser();


  let isFavorited = false;
  if (user) {
    const { data: favorData } = await supabase
      .from('is_favor')
      .select('id')
      .eq('user_id', user.id)
      .eq('product_id', id)
      .single();
    
    isFavorited = !!favorData;
  }

  const reviews = reviewsData || [];
  const reviewsCount = reviews.length;
  const avgRating = reviewsCount > 0 
    ? reviews.reduce((acc, item) => acc + item.rate, 0) / reviewsCount 
    : 0;

  let recommendedProducts: Product[] = [];

  try {
    const { data: productCategories } = await supabase
      .from('product_category')
      .select('*')
      .eq('id_product', id) as { data: product_category[] };

    if (productCategories && productCategories.length > 0) {
      const categoryNames = productCategories.map(c => c.category);
      

      const { data: recIds } = await supabase
        .from('product_category')
        .select('*')
        .in('category', categoryNames) as { data: product_category[] };

      if (recIds && recIds.length > 0) {
        const allRecIds = recIds.map(item => item.id_product);
        const uniqueRecIds = [...new Set(allRecIds)];
        const filteredRecIds = uniqueRecIds.filter(recId => recId !== id);

        if (filteredRecIds.length > 0) {
          const { data: recs } = await supabase
            .from('Product')
            .select('*')
            .in('id', filteredRecIds)
            .limit(10) as { data: Product[] };

          if (recs && recs.length > 0) {
            recommendedProducts = recs;
          }
        }
      }
    }
  } catch (e) {
    console.error("Error loading recommendations:", e);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        <div className="px-4 sm:px-6 lg:px-8 xl:px-32.5">

          <p className="py-8 sm:py-12 lg:py-20 text-sm text-gray-600">Главная / Каталог / {product.name}</p>
          <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 mb-16">
            <div className="flex flex-row lg:flex-col justify-center gap-4 order-2 lg:order-1">
              {[1, 2, 3, 4].map((num) => {
                const imgKey = `img${num}` as keyof typeof photos;
                return (
                  <div key={num} className="w-20 h-20 lg:w-42 lg:h-34 bg-[#F5F5F5] flex items-center justify-center rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={photos?.[imgKey] || "/img/placeholder.png"}
                      alt={`фото товара ${num}`}
                      width={168}
                      height={136}
                      className="object-contain w-full h-full"
                      unoptimized 
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex-1 max-w-[400px] w-full order-1 lg:order-2">
              <div className="h-100 lg:h-150 w-full bg-[#F5F5F5] rounded-xl flex items-center justify-center p-4 sm:p-6 border border-gray-200">
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image 
                    src={getImageUrl(product.Img_logo)} 
                    alt={product.name} 
                    width={400}
                    height={600}
                    className="object-contain w-full h-full"
                    priority
                    unoptimized
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 min-w-[280px] max-w-100 order-3 lg:h-150">
              <ProductClient 
                product={product}
                avgRating={avgRating}
                reviewsCount={reviewsCount}
                initialIsFavorited={isFavorited}
              />
            </div>
          </div>

          {recommendedProducts.length > 0 && (
            <div className="mt-16 sm:mt-20 lg:mt-24 mb-10">
              <FlashSales 
                title="" 
                subtitle="Recommendations" 
                products={recommendedProducts}
                variant="default"
                showButton="viewAll"
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}