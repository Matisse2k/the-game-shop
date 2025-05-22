import { CartItemDetail, cartResponse } from "@shared/types";

@Interface
export abstract class ICartService {
    public abstract addToCart(user_id: number, game_id: number): Promise<cartResponse>;
    public abstract getCart(user_id: number): Promise<{ success: boolean; items: CartItemDetail[]; total?: number }>;
    public abstract removeFromCart(user_id: number, game_id: number): Promise<cartResponse>;
}
