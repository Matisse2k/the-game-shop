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
        const response: Response = await fetch("/api/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(gameContent),
        });

        if (!response.ok) {
            return { success: false };
        }
        return { success: true };
    }
}
