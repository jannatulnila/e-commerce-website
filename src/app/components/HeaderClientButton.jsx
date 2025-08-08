"use client";
import { Heart, ShoppingCart } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeaderClientButton() {
  const { data: session } = useSession();
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (!session) return;

    const fetchData = async () => {
      try {
        // Fetch user favorites
        const favoritesRes = await fetch("/api/users/me");
        const favoritesData = await favoritesRes.json();
        setFavoritesCount(favoritesData?.favorites?.length || 0);

        // Fetch cart
        const cartRes = await fetch("/api/cart");
        const cartData = await cartRes.json();
        setCartCount(Array.isArray(cartData) ? cartData.length : 0);
      } catch (error) {
        console.error("Header data fetch error:", error);
      }
    };

    fetchData();
  }, [session]);

  return (
    <div className="flex items-center gap-3">
      {/* Favorites Button */}
      <Link href="/favorites" className="relative">
        <button
          title="My favorites"
          className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50 relative"
        >
          <Heart size={20} />
          {favoritesCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full">
              {favoritesCount}
            </span>
          )}
        </button>
      </Link>

      {/* Cart Button */}
      <Link href="/cart" className="relative">
        <button
          title="Cart"
          className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50 relative"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </Link>
    </div>
  );
}
