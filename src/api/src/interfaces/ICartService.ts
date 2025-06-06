import { CartItemDetail, cartResponse } from "@shared/types";

@Interface
/**
 * Cart operations interface for backend API.
 * Requires explicit user_id for all operations.
 */
export abstract class ICartService {
    public abstract addToCart(user_id: number, game_id: number): Promise<cartResponse>;
    public abstract getCart(user_id: number): Promise<{ success: boolean; items: CartItemDetail[]; total?: number }>;
    public abstract removeFromCart(user_id: number, game_id: number): Promise<cartResponse>;
}
