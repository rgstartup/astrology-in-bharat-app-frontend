"use client";

import { useCallback, useState } from "react";
import { useWishlistStore } from "@/store/wishlistStore";
import { WishlistService } from "../services/wishlist.service";

export type WishlistType = "expert" | "product" | "puja" | "merchant";

interface ToggleLikeInput {
  id: string;
  type: WishlistType;
  isLiked: boolean;
}

function applyOptimisticWishlistUpdate({ id, type, isLiked }: ToggleLikeInput) {
  if (type === "expert") {
    useWishlistStore.setState((state) => ({
      expertWishlistItems: isLiked
        ? state.expertWishlistItems.filter(
            (item) => String(item.expertId || item.expert?.id) !== String(id),
          )
        : [
            ...state.expertWishlistItems,
            { expertId: id, expert: { id } } as never,
          ],
    }));
    return;
  }

  if (type === "puja") {
    useWishlistStore.setState((state) => ({
      pujaWishlistItems: isLiked
        ? state.pujaWishlistItems.filter(
            (item) =>
              String((item as { pujaId?: string }).pujaId || item.puja?.id) !==
              String(id),
          )
        : [...state.pujaWishlistItems, { pujaId: id, puja: { id } } as never],
    }));
    return;
  }

  if (type === "merchant") {
    useWishlistStore.setState((state) => ({
      merchantWishlistItems: isLiked
        ? state.merchantWishlistItems.filter(
            (item) => String(item.merchantId || item.id) !== String(id),
          )
        : [...state.merchantWishlistItems, { id, merchantId: id } as never],
    }));
    return;
  }

  useWishlistStore.setState((state) => ({
    wishlistItems: isLiked
      ? state.wishlistItems.filter(
          (item) => String(item.productId || item.product?.id) !== String(id),
        )
      : [...state.wishlistItems, { productId: id, product: { id } } as never],
  }));
}

async function executeWishlistToggle({ id, type, isLiked }: ToggleLikeInput) {
  if (type === "expert") {
    return isLiked
      ? WishlistService.removeExpertFromWishlist(id)
      : WishlistService.addExpertToWishlist(id);
  }
  if (type === "puja") {
    return isLiked
      ? WishlistService.removePujaFromWishlist(id)
      : WishlistService.addPujaToWishlist(id);
  }
  if (type === "merchant") {
    return isLiked
      ? WishlistService.removeMerchantFromWishlist(id)
      : WishlistService.addMerchantToWishlist(id);
  }
  return isLiked
    ? WishlistService.removeFromWishlist(id)
    : WishlistService.addToWishlist(id);
}

/**
 * Optimistically toggles wishlist membership across expert, puja, merchant, and product entities
 * backed by Zustand `useWishlistStore`.
 */
export const useWishlist = () => {
  const [isPending, setIsPending] = useState(false);

  const toggleLike = useCallback(async (input: ToggleLikeInput) => {
    const store = useWishlistStore.getState();
    const previousState = {
      expertWishlistItems: store.expertWishlistItems,
      wishlistItems: store.wishlistItems,
      pujaWishlistItems: store.pujaWishlistItems,
      merchantWishlistItems: store.merchantWishlistItems,
    };

    setIsPending(true);
    applyOptimisticWishlistUpdate(input);

    try {
      await executeWishlistToggle(input);
    } catch {
      useWishlistStore.setState(previousState);
    } finally {
      setIsPending(false);
      void useWishlistStore.getState().fetchWishlist(true);
    }
  }, []);

  return {
    toggleLike,
    isPending,
  };
};
