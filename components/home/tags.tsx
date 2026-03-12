
import Link from 'next/link';


export default function CategoryMenu() {
  return (
    <div className="flex flex-col gap-4 pt-10 min-w-54">

      <Link 
        href="/ViewAll?category=womens-fashion" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Woman’s Fashion
      </Link>


      <Link 
        href="/ViewAll?category=mens-fashion" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Men’s Fashion
      </Link>


      <Link 
        href="/ViewAll?category=electronics" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Electronics
      </Link>


      <Link 
        href="/ViewAll?category=home-and-lifestyle" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Home & Lifestyle
      </Link>


      <Link 
        href="/ViewAll?category=medicine" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Medicine
      </Link>


      <Link 
        href="/ViewAll?category=sports-and-outdoor" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Sports & Outdoor
      </Link>


      <Link 
        href="/ViewAll?category=babies-and-toys" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Baby’s & Toys
      </Link>


      <Link 
        href="/ViewAll?category=groceries-and-pets" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Groceries & Pets
      </Link>


      <Link 
        href="/ViewAll?category=health-and-beauty" 
        className="hover:text-[#DB4444] transition-colors"
      >
        Health & Beauty
      </Link>
    </div>
  );
}