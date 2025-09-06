import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useProfile } from './useProfile';
import { toast } from '@/hooks/use-toast';

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  added_at: string;
  product: {
    id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    image_url: string;
    seller_id: string;
    status: string;
    seller: {
      username: string;
    };
  };
}

export const useCart = () => {
  const { user } = useAuth();
  const { profile } = useProfile();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile) {
      fetchCartItems();
    } else {
      setCartItems([]);
      setLoading(false);
    }
  }, [profile]);

  const fetchCartItems = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('cart')
        .select(`
          *,
          product:products(
            *,
            seller:profiles!products_seller_id_fkey(username)
          )
        `)
        .eq('user_id', profile.id);

      if (error) {
        console.error('Error fetching cart:', error);
        toast({
          title: "Error",
          description: "Failed to fetch cart items.",
          variant: "destructive",
        });
      } else {
        setCartItems(data as CartItem[] || []);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId: string) => {
    if (!profile) {
      toast({
        title: "Sign in required",
        description: "Please sign in to add items to your cart.",
        variant: "destructive",
      });
      return { error: new Error('Not authenticated') };
    }

    try {
      const { data, error } = await supabase
        .from('cart')
        .insert({
          user_id: profile.id,
          product_id: productId,
        })
        .select()
        .single();

      if (error) {
        if (error.code === '23505') {
          toast({
            title: "Already in cart",
            description: "This item is already in your cart.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Error",
            description: "Failed to add item to cart.",
            variant: "destructive",
          });
        }
        return { error };
      } else {
        toast({
          title: "Added to cart",
          description: "Item has been added to your cart.",
        });
        fetchCartItems();
        return { data, error: null };
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to add item to cart.",
        variant: "destructive",
      });
      return { error };
    }
  };

  const removeFromCart = async (cartItemId: string) => {
    try {
      const { error } = await supabase
        .from('cart')
        .delete()
        .eq('id', cartItemId);

      if (error) {
        toast({
          title: "Error",
          description: "Failed to remove item from cart.",
          variant: "destructive",
        });
        return { error };
      } else {
        toast({
          title: "Removed from cart",
          description: "Item has been removed from your cart.",
        });
        fetchCartItems();
        return { error: null };
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to remove item from cart.",
        variant: "destructive",
      });
      return { error };
    }
  };

  const clearCart = async () => {
    if (!profile) return { error: new Error('Not authenticated') };

    try {
      const { error } = await supabase
        .from('cart')
        .delete()
        .eq('user_id', profile.id);

      if (error) {
        toast({
          title: "Error",
          description: "Failed to clear cart.",
          variant: "destructive",
        });
        return { error };
      } else {
        setCartItems([]);
        return { error: null };
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to clear cart.",
        variant: "destructive",
      });
      return { error };
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.product.price, 0);
  };

  return {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalPrice,
    refetch: fetchCartItems,
  };
};