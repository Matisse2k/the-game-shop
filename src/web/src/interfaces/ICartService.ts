import { cartResponse } from "@shared/types";

@Interface
export abstract class ICartService {
    public abstract addToCart(user_id: number, game_id: number): Promise<cartResponse>;
}
