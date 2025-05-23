import { Cart, cartResponse, GetCartResponse } from "@shared/types";
import { ICartService } from "@web/interfaces/ICartService";

/**
 * Frontend service for managing shopping cart operations via API calls.
 * Handles communication with the backend cart endpoints including adding items,
 * fetching cart contents, and removing items.
 *
 * Uses cookies for authentication and includes proper error handling
 * for network failures and API errors.
 *
 * @implements {ICartService}
 */
export class CartService implements ICartService {
    /**
     * Adds a game to the user's shopping cart.
     *
     * @param game_id - The unique identifier of the game to add
     * @returns Promise resolving to operation result with success status and optional error message
     *
     * @example
     * ```typescript
     * const cartService = new CartService();
     * const result = await cartService.addToCart(123);
     * if (result.success) {
     *   console.log("Game added to cart successfully");
     * } else {
     *   console.error("Failed to add game:", result.message);
     * }
     * ```
     */
    public async addToCart(game_id: number): Promise<cartResponse> {
        /** Request payload containing the game ID to add */
        const gameContent: Cart = {
            game_id: game_id,
        };

        /** HTTP response from the add to cart API endpoint */
        const response: Response = await fetch(`${VITE_API_URL}cart`, {
            method: "POST",
            credentials: "include", // Include authentication cookies
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(gameContent),
        });

        if (!response.ok) {
            return { success: false };
        }

        /** Parsed response data from the API */
        const data: cartResponse = await response.json() as cartResponse;
        if (!data.success) {
            return { success: false, message: data.message };
        }

        return { success: true };
    }

    /**
     * Retrieves the current user's cart contents including items and total price.
     *
     * @returns Promise resolving to cart data with items array, total price, and success status
     *
     * @example
     * ```typescript
     * const cartService = new CartService();
     * const cart = await cartService.getCart();
     * if (cart.success) {
     *   console.log(`Cart has ${cart.items.length} items, total: €${cart.total}`);
     *   cart.items.forEach(item => console.log(item.title, item.price));
     * }
     * ```
     */
    public async getCart(): Promise<GetCartResponse> {
        /** HTTP response from the get cart API endpoint */
        const response: Response = await fetch(`${VITE_API_URL}get/cart`, {
            method: "GET",
            credentials: "include", // Include authentication cookies
        });

        // Return empty cart on network/fetch error or 4xx/5xx status
        if (!response.ok) {
            return { success: false, items: [], total: 0 };
        }

        /** Parsed cart data including items and calculated total */
        const data: GetCartResponse = await response.json() as GetCartResponse;
        return data;
    }

    /**
     * Removes a specific game from the user's shopping cart.
     *
     * @param game_id - The unique identifier of the game to remove
     * @returns Promise resolving to operation result with success status and optional message
     *
     * @example
     * ```typescript
     * const cartService = new CartService();
     * const result = await cartService.removeFromCart(123);
     * if (result.success) {
     *   console.log("Game removed from cart");
     * } else {
     *   console.error("Removal failed:", result.message);
     * }
     * ```
     */
    public async removeFromCart(game_id: number): Promise<cartResponse> {
        /** HTTP response from the remove from cart API endpoint */
        const response: Response = await fetch(`${VITE_API_URL}cart/${game_id}`, {
            method: "DELETE",
            credentials: "include", // Include authentication cookies
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            return { success: false, message: "Failed to remove from cart" };
        }

        /** Parsed response data from the remove operation */
        const data: cartResponse = await response.json() as cartResponse;
        return data;
    }
}
