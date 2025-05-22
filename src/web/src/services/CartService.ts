import { Cart, cartResponse, GetCartResponse } from "@shared/types";
import { ICartService } from "@web/interfaces/ICartService";

/**
 * Service for fetching game images from the backend API.
 */
export class CartService implements ICartService {
    public async addToCart(game_id: number): Promise<cartResponse> {
        const gameContent: Cart = {
            game_id: game_id,
        };
        const response: Response = await fetch(`${VITE_API_URL}cart`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(gameContent),
        });

        if (!response.ok) {
            return { success: false };
        }

        // Fix: Proper type annotation
        const data: cartResponse = await response.json() as cartResponse;
        if (!data.success) {
            return { success: false, message: data.message };
        }

        return { success: true };
    }

    public async getCart(): Promise<GetCartResponse> {
        const response: Response = await fetch(`${VITE_API_URL}get/cart`, {
            method: "GET",
            credentials: "include",
        });

        // Bij network/fetch-fout of 4xx/5xx
        if (!response.ok) {
            return { success: false, items: [], total: 0 };
        }

        // Fix: Proper type annotation and casting
        const data: GetCartResponse = await response.json() as GetCartResponse;
        // data heeft nu altijd .success én .items
        return data;
    }

    public async removeFromCart(game_id: number): Promise<cartResponse> {
        const response: Response = await fetch(`${VITE_API_URL}cart/${game_id}`, {
            method: "DELETE",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            return { success: false, message: "Failed to remove from cart" };
        }

        // Fix: Proper type annotation
        const data: cartResponse = await response.json() as cartResponse;
        return data;
    }
}
