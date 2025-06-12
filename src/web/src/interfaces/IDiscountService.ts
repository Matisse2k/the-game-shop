import { DiscountCode, DiscountCodeResponse, ApplyDiscountResponse } from "@shared/types";

/**
 * Discount code operations interface for frontend.
 * Authentication handled via cookies.
 * All communication goes through backend for security.
 */
export abstract class IDiscountService {
    /**
     * Validates a discount code without applying it
     */
    public abstract validateDiscountCode(code: string): Promise<DiscountCodeResponse>;

    /**
     * Retrieves all available discount codes
     */
    public abstract getAllDiscountCodes(): Promise<DiscountCode[]>;

    /**
     * Applies a discount code to the user's cart
     */
    public abstract applyDiscountCode(code: string): Promise<ApplyDiscountResponse>;
}
