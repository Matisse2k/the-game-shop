import { DiscountCode, DiscountCodeResponse, ApplyDiscountResponse } from "@shared/types";

@Interface
/**
 * Discount code operations interface for backend API.
 * Uses only external 3rd party API without local database storage.
 */
export abstract class IDiscountService {
    /**
     * Validates a discount code without applying it
     */
    public abstract validateDiscountCode(code: string): Promise<DiscountCodeResponse>;

    /**
     * Retrieves all available discount codes from external service
     */
    public abstract getAllDiscountCodes(): Promise<DiscountCode[]>;

    /**
     * Applies a discount code by marking it as used via external API
     */
    public abstract applyDiscountCode(code: string, cartTotal: number): Promise<ApplyDiscountResponse>;
}
