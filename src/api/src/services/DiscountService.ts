import { DiscountCode, DiscountCodeResponse, ApplyDiscountResponse } from "@shared/types";
import { IDiscountService } from "@api/interfaces/IDiscountService";

/**
 * Backend service for managing discount code operations with external API integration only.
 * Handles discount code validation and application without local database persistence.
 *
 * Integrates with external discount code service API for all discount operations.
 * Cart totals are calculated on-the-fly without storing discount state.
 *
 * @implements {IDiscountService}
 */
export class DiscountService implements IDiscountService {
    /** Base URL for the external discount code service API */
    private readonly DISCOUNT_API_BASE_URL = process.env.VITE_API_DISCOUNT_URL || "http://oege.ie.hva.nl:8411/api/";

    /**
     * Validates a discount code by calling the external API service.
     */
    public async validateDiscountCode(code: string): Promise<DiscountCodeResponse> {
        try {
            const response: Response = await fetch(`${this.DISCOUNT_API_BASE_URL}discount_codes/${code}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                return {
                    success: false,
                    message: response.status === 404 ? "Discount code not found" : "Failed to validate discount code",
                };
            }

            const discountCodes: DiscountCode[] = await response.json() as DiscountCode[];

            if (discountCodes.length === 0) {
                return {
                    success: false,
                    message: "Discount code not found",
                };
            }

            const discountCode: DiscountCode = discountCodes[0];

            return {
                success: true,
                discountCode: discountCode,
                message: discountCode.valid ? "Valid discount code" : "Discount code is expired or already used",
            };
        }
        catch (error) {
            console.error("Error validating discount code:", error);
            return {
                success: false,
                message: "Network error while validating discount code",
            };
        }
    }

    /**
     * Retrieves all available discount codes from the external API service.
     */
    public async getAllDiscountCodes(): Promise<DiscountCode[]> {
        try {
            const response: Response = await fetch(`${this.DISCOUNT_API_BASE_URL}discount_codes`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                console.error("Failed to fetch discount codes from external API");
                return [];
            }

            const discountCodes: DiscountCode[] = await response.json() as DiscountCode[];
            return discountCodes;
        }
        catch (error) {
            console.error("Error fetching discount codes:", error);
            return [];
        }
    }

    /**
     * Applies a discount code by validating it and marking it as used via the external API.
     */
    public async applyDiscountCode(code: string, cartTotal: number): Promise<ApplyDiscountResponse> {
        try {
            // First validate the discount code
            const validationResult: DiscountCodeResponse = await this.validateDiscountCode(code);

            if (!validationResult.success || !validationResult.discountCode) {
                return {
                    success: false,
                    originalTotal: cartTotal,
                    discountAmount: 0,
                    finalTotal: cartTotal,
                    message: validationResult.message || "Invalid discount code",
                };
            }

            const discountCode: DiscountCode = validationResult.discountCode;

            if (!discountCode.valid) {
                return {
                    success: false,
                    originalTotal: cartTotal,
                    discountAmount: 0,
                    finalTotal: cartTotal,
                    message: "Discount code is expired or already used",
                };
            }

            // Mark the discount code as used via external API
            try {
                const useResponse: Response = await fetch(`${this.DISCOUNT_API_BASE_URL}discount_codes/${code}/use`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (!useResponse.ok) {
                    return {
                        success: false,
                        originalTotal: cartTotal,
                        discountAmount: 0,
                        finalTotal: cartTotal,
                        message: "Failed to apply discount code",
                    };
                }

                const usedDiscountCodes: DiscountCode[] = await useResponse.json() as DiscountCode[];

                if (usedDiscountCodes.length === 0) {
                    return {
                        success: false,
                        originalTotal: cartTotal,
                        discountAmount: 0,
                        finalTotal: cartTotal,
                        message: "Failed to apply discount code",
                    };
                }

                const usedDiscountCode: DiscountCode = usedDiscountCodes[0];

                // Calculate discount amount and final total
                const discountAmount: number = Math.min(discountCode.amount, cartTotal);
                const finalTotal: number = Math.max(0, cartTotal - discountAmount);

                return {
                    success: true,
                    discountCode: usedDiscountCode,
                    originalTotal: cartTotal,
                    discountAmount: discountAmount,
                    finalTotal: finalTotal,
                    message: `Discount applied! You saved €${discountAmount.toFixed(2)}`,
                };
            }
            catch (apiError) {
                console.error("Error marking discount code as used:", apiError);
                return {
                    success: false,
                    originalTotal: cartTotal,
                    discountAmount: 0,
                    finalTotal: cartTotal,
                    message: "Failed to apply discount code",
                };
            }
        }
        catch (error) {
            console.error("Error applying discount code:", error);
            return {
                success: false,
                originalTotal: cartTotal,
                discountAmount: 0,
                finalTotal: cartTotal,
                message: "Failed to apply discount code",
            };
        }
    }
}
