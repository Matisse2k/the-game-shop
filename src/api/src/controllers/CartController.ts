import { Request, Response } from "express";
import { ICartService } from "@api/interfaces/ICartService";
import { CartService } from "../services/CartService";
import { Cart } from "@shared/types";

export class CartController {
    private readonly _cartService: ICartService = new CartService();

    public async addToCart(req: Request, res: Response): Promise<void> {
        const data: Cart = req.body as Cart;
        await this._cartService.addToCart(req.userId, data.game_id);
        res.status(201).json({ success: true });
    };

    // public async AddToCart(req: Request, res: Response): Promise<void> {
    //     const request: Cart = req.body as Cart;

    //     const cartResponse: Cart | undefined = await this._cartService.AddToCart(
    //         request
    //     );

    //     res.json(cartResponse);
    // }
}
