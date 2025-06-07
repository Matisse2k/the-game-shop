import { Request, Response } from "express";
import { ICartService } from "@api/interfaces/ICartService";
import { CartService } from "../services/CartService";
import { Cart, cartResponse } from "@shared/types";

export class CartController {
    private readonly _cartService: ICartService = new CartService();

    public async addToCart(req: Request, res: Response): Promise<void> {
        const data: Cart = req.body as Cart;

        const user_id: number = Number(req.userId);
        const success: cartResponse = await this._cartService.addToCart(user_id, data.game_id);
        res.status(201).json(success);
    };

    public async getCart(req: Request, res: Response): Promise<void> {
        const user_id: number = Number(req.userId);
        const result: cartResponse = await this._cartService.getCart(user_id);
        res.status(result.success ? 200 : 500).json(result);
    }

    public async removeFromCart(req: Request, res: Response): Promise<void> {
        const game_id: number = Number(req.params.id);
        const user_id: number = Number(req.userId);

        const result: cartResponse = await this._cartService.removeFromCart(user_id, game_id);
        res.status(result.success ? 200 : 400).json(result);
    }
}
