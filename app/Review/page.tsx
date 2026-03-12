import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface ReviewItem {
  id: string;
  rate: number;
  created_at: string;
  product: {
    id: string;
    name: string;
    Img_logo: string;
    price: number;
  };
}

export default async function MyReviews() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/Login");
  }

  const { data: reviews, error } = await supabase
    .from('Review')
    .select(`
      id,
      rate,
      product:Product (
        id,
        name,
        Img_logo,
        price
      )
    `)
    .eq('user_id', user.id) as {data: ReviewItem[], error: any}


  if (error) {
    console.log("Ошибка загрузки отзывов:", error);
  }

  const reviewItems = (reviews as any[]) || [];


  const renderStars = (rating: number) => {
    const roundedRating = Math.round(rating * 2) / 2;
    
    return [...Array(5)].map((_, i) => {
      const step = i + 1;
      const isActive = roundedRating >= step;
      const isHalf = roundedRating === step - 0.5;
      
      const src = isActive 
        ? "/img/icons/stars/Vector (1).svg"
        : isHalf 
          ? "/img/icons/stars/star-half-filled.svg"
          : "/img/icons/stars/Vector.svg";
  
      return (
        <Image
          key={i}
          src={src}
          alt="star"
          width={18}
          height={18}
          className="inline-block"
        />
      );
    });
  };



  return (
    <div>
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">Мои отзывы</h1>

        {reviewItems.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">У вас пока нет отзывов</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviewItems.map((item, index) => (
              <div 
                key={`${item.product.id}-${index}`}
                className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <Link href={`/product/${item.product.id}`}>
                  <div className="flex items-center gap-6">

                    <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center p-2">
                      <div className="relative w-full h-full">
                        <Image
                          src={item.product.Img_logo}
                          alt={item.product.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>


                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-1">
                        {item.product.name}
                      </h3>
                      

                      <div className="flex items-center gap-1 mb-2">
                        {renderStars(item.rate)}
                        <span className="text-sm text-gray-500 ml-2">
                          {item.rate}.0
                        </span>
                      </div>

                      <div className="flex gap-4 text-sm text-gray-600">
                        <p>Цена: ${item.product.price}</p>
                    
                      </div>
                    </div>


                    <div className="min-w-[100px] text-right">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                        Отзыв
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}