import { cartResponse, CartItemDetail } from "@shared/types";

@Interface
export abstract class ICartService {
    public abstract addToCart(game_id: number): Promise<cartResponse>;
    public abstract getCart(): Promise<{ success: boolean; items: CartItemDetail[] }>;
    public abstract removeFromCart(game_id: number): Promise<cartResponse>;
}
