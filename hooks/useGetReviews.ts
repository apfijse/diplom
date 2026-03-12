"use client"
import { supabase } from "@/lib/supabase";
import { useEffect, useState, useCallback } from "react";

export function useGetProductReviews(productId: string) {
    const [reviews, setReviews] = useState<{ rate: number }[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchReviews = useCallback(async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('Review')
                .select('rate')
                .eq('product_id', productId);

            if (!error) setReviews(data || []);
        } finally {
            setLoading(false);
        }
    }, [productId]);

    useEffect(() => {
        fetchReviews();
    }, [fetchReviews]);

    return { reviews, refetchReviews: fetchReviews, loadingReviews: loading };
}