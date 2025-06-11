import { Request, Response } from "express";
import { IDiscountService } from "@api/interfaces/IDiscountService";
import { ICartService } from "@api/interfaces/ICartService";
import { DiscountService } from "../services/DiscountService";
import { CartService } from "../services/CartService";
import { DiscountCodeResponse, ApplyDiscountResponse, DiscountCode } from "@shared/types";

/**
 * Controller for handling discount code operations.
 */
export class DiscountController {
    private readonly _discountService: IDiscountService = new DiscountService();
    private readonly _cartService: ICartService = new CartService();

    /**
     * Validates a discount code without applying it.
     */
    public async validateDiscountCode(req: Request, res: Response): Promise<void> {
        const code: string = req.params.code;
        const result: DiscountCodeResponse = await this._discountService.validateDiscountCode(code);
        res.status(result.success ? 200 : 404).json(result);
    }

    /**
     * Retrieves all available discount codes.
     */
    public async getAllDiscountCodes(_req: Request, res: Response): Promise<void> {
        const discountCodes: DiscountCode[] = await this._discountService.getAllDiscountCodes();
        res.status(200).json(discountCodes);
    }

    /**
     * Applies a discount code to the user's cart.
     */
    public async applyDiscountCode(req: Request, res: Response): Promise<void> {
        const user_id: number = Number(req.userId);
        const { code } = req.body as { code: string };

        const cartData: Awaited<ReturnType<ICartService["getCart"]>> = await this._cartService.getCart(user_id);
        const cartTotal: number = cartData.success ? (cartData.total || 0) : 0;

        const result: ApplyDiscountResponse = await this._discountService.applyDiscountCode(code, cartTotal);
        res.status(result.success ? 200 : 400).json(result);
    }
}
