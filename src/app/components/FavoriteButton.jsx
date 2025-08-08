"use client";
import { Heart } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function FavoriteButton({ productId }) {
  const { data: session } = useSession();
  const [isFavorite, setIsFavorite] = useState(false);
  const router = useRouter()

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!session) return;
      const res = await fetch("/api/users/me");
      const data = await res.json();
      setIsFavorite(data.favorites.includes(productId));
    };
    fetchFavorites();
  }, [session, productId]);

  const toggleFavorite = async () => {
     if (!session) {
      toast.error("Please login first");
      router.push('/login')
      return;
    }

    const method = isFavorite ? "DELETE" : "POST";
    const res = await fetch("/api/favorites", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });

    const result = await res.json();
    if (result.success) setIsFavorite(!isFavorite);
  };

  return (
    <button onClick={toggleFavorite} className="">
      <Heart
        size={20}
        className={isFavorite ? "text-red-500 fill-red-500 " : "text-gray-600"}
      />
    </button>
  );
}
