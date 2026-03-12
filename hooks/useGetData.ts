"use client"

import { Product } from "@/lib/interfaces";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export function useProductCartData() {


    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('Product')
                    .select('*')
                    .order('created_at', { ascending: true })
                    .limit(10);

                if (error) {
                    setError(error.message);
                    console.error("Ошибка загрузки продуктов:", error);
                } else {
                    setProducts(data || []);
                }
            } catch (err) {
                setError("Произошла ошибка при загрузке данных");
                console.error("Ошибка:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []); // Пустой массив зависимостей = выполняется один раз при монтировании

    return { products, loading, error };
}