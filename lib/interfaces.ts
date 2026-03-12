

export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    availability: boolean;
    Img_logo: string;
    Img_detales: string;
    product_count: number;
    created_at: string;
    avg_rating: number;
    reviews_count: number;
}

export interface product_photoes {
    id: string;
    img1: string | "/img/placeholder.png";
    img2: string | "/img/placeholder.png";
    img3: string | "/img/placeholder.png";
    img4: string | "/img/placeholder.png";
    product_Id: string;
}

export interface Profile {
    id: string;          
    created_at: string;  
    username: string | null;
    email: string | null;  
    firstName: string;
    lastName: string;
    companyName: string;
    streetAddress: string;
    town: string;
    saveInfo: boolean;
    phone: string;
    apartment: string;
    agreement: boolean;
  }


  export interface product_category {
    id: string;
    category: string;
    id_product: string;
  }

  export interface Sale {
    id: string;
    name:string;
    created_at: string;
    end_date: string;
    description: string;
  }

  export interface Review {
    id: string;
    user_id: string;
    rate: number;
    product_id: string;
  }

  export interface CheckoutItem {
    product: Product;
    quantity: number;
  }

  export interface is_favor {
    id: string;
    user_id: string;
    product_id: string;
  }