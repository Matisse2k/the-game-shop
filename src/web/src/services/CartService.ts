import { Cart, cartResponse } from "@shared/types";
import { ICartService } from "@web/interfaces/ICartService";
/**
 * Service for fetching game images from the backend API.
 */
export class CartService implements ICartService {
    public async addToCart(user_id: number, game_id: number): Promise<cartResponse> {
        const gameContent: Cart = {
            user_id: user_id,
            game_id: game_id,
        };
        const response: Response = await fetch(`${VITE_API_URL}cart`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(gameContent),
        });

        if (!response.ok) {
            return { success: false };
        }
        const data: cartResponse = await response.json();
        if (!data.success) {
            return { success: false, message: data.message };
        }

        return { success: true };
    }

    public async getCart(user_id: number) {
        const res = await fetch(`${VITE_API_URL}cart/${user_id}`, { method: "GET" });
        if (!res.ok) return { success: false, items: [] };
        return res.json();
    }
}
