import { cartResponse, GetCartResponse } from "@shared/types";

/**
 * Cart operations interface for frontend.
 * Authentication handled via cookies.
 */
export abstract class ICartService {
    public abstract addToCart(game_id: number): Promise<cartResponse>;
    public abstract getCart(): Promise<GetCartResponse>;
    public abstract removeFromCart(game_id: number): Promise<cartResponse>;
}
