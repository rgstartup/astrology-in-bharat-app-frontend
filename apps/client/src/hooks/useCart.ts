import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCartStore } from "@/store/cartStore";
import { CartService } from "../services/cart.service";
import { notify } from "@/lib/notify";
import { getErrorMessage } from "@repo/lib";

export const useCart = () => {
  const queryClient = useQueryClient();
  const fetchCart = useCartStore((state) => state.fetchCart);

  const addToCartMutation = useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: {
      productId: string;
      quantity: number;
    }) => {
      const result = await CartService.addToCart(productId, quantity);
const data = result.ok ? result.data : null;
const error = result.ok ? null : result.error;
      if (error) throw error;
      return data;
    },
    // Optimistic Update
    onMutate: async ({ productId, quantity }) => {
      // Cancel outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["cart"] });

      // Snapshot the previous value
      const previousState = useCartStore.getState();

      // Show instant success notification
      notify.success("Added to cart! Click to view", {
        onClick: () => (window.location.href = "/cart"),
        autoClose: 3000,
        style: { cursor: "pointer" },
      });

      // Optimistically update the Zustand store
      useCartStore.setState((state) => {
        const existingItemIndex = state.cartItems.findIndex(
          (item) => item.product.id === productId,
        );

        const newItems = [...state.cartItems];
        if (existingItemIndex > -1) {
          newItems[existingItemIndex] = {
            ...newItems[existingItemIndex],
            quantity: (newItems[existingItemIndex]?.quantity || 0) + quantity,
          } as any;
        } else {
          newItems.push({
            id: Math.random(),
            productId,
            quantity,
            product: { id: productId, name: "Loading...", price: 0 },
          } as any);
        }

        return {
          cartItems: newItems,
          cartCount: state.cartCount + quantity,
        };
      });

      return { previousState };
    },
    onError: (err, variables, context) => {
      if (context?.previousState) {
        useCartStore.setState(context.previousState);
      }
      notify.error(getErrorMessage(err) || "Failed to add item to cart");
    },
    onSuccess: () => {
      // Success handled optimistically in onMutate
    },
    onSettled: () => {
      // Always refetch after error or success to sync with server
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      fetchCart();
    },
  });

  return {
    addToCart: addToCartMutation.mutate,
    isAdding: addToCartMutation.isPending,
  };
};
