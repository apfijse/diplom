"use client"

import { Color_variants } from "@/lib/interfaces";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

interface Request {
    productId: string,
}

export function useGetProductVariants({productId}:Request ) {

    const [color_variants, setColor_variants] = useState<Color_variants[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('product_variants')
                    .select('*')
                    .eq("id_product", productId);

                if (error) {
                    setError(error.message);
                    console.log("Ошибка загрузки продуктов:", error);
                } else if (data) {
                    // Фильтруем данные, чтобы оставить только по одному объекту на каждый цвет
                    const uniqueByColor = data.filter((item, index, self) =>
                        index === self.findIndex((t) => t.color === item.color)
                    );
                    
                    setColor_variants(uniqueByColor);
                }
            } catch (err) {
                setError("Произошла ошибка при загрузке данных");
                console.log("Ошибка:", err);

                
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []); 

    return { color_variants, loading, error };
}