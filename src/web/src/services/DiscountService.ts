import { DiscountCode, DiscountCodeResponse, ApplyDiscountResponse } from "@shared/types";
import { IDiscountService } from "@web/interfaces/IDiscountService";

/**
 * Frontend service for managing discount code operations via backend API calls only.
 * ALL external API communication happens through the backend for security reasons.
 * Frontend never directly calls external APIs.
 *
 * Uses cookies for authentication and includes proper error handling
 * for network failures and API errors.
 *
 * @implements {IDiscountService}
 */
export class DiscountService implements IDiscountService {
    /**
     * Validates a discount code by checking if it exists and is valid via backend.
     *
     * @param code - The discount code to validate
     * @returns Promise resolving to validation result with discount code data
     */
    public async validateDiscountCode(code: string): Promise<DiscountCodeResponse> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}discount/validate/${code}`, {
                method: "GET",
                credentials: "include",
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

            const data: DiscountCodeResponse = await response.json() as DiscountCodeResponse;
            return data;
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
     * Retrieves all available discount codes via backend.
     *
     * @returns Promise resolving to array of all discount codes
     */
    public async getAllDiscountCodes(): Promise<DiscountCode[]> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}discount/all`, {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                console.error("Failed to fetch discount codes via backend");
                return [];
            }

            const data: DiscountCode[] = await response.json() as DiscountCode[];
            return data;
        }
        catch (error) {
            console.error("Error fetching discount codes:", error);
            return [];
        }
    }

    /**
     * Applies a discount code to the user's cart via backend.
     *
     * @param code - The discount code to apply
     * @returns Promise resolving to application result with updated cart totals
     */
    public async applyDiscountCode(code: string): Promise<ApplyDiscountResponse> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}discount/apply`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ code }),
            });

            if (!response.ok) {
                return {
                    success: false,
                    originalTotal: 0,
                    discountAmount: 0,
                    finalTotal: 0,
                    message: response.status === 404 ? "Discount code not found" : "Failed to apply discount code",
                };
            }

            const data: ApplyDiscountResponse = await response.json() as ApplyDiscountResponse;
            return data;
        }
        catch (error) {
            console.error("Error applying discount code:", error);
            return {
                success: false,
                originalTotal: 0,
                discountAmount: 0,
                finalTotal: 0,
                message: "Network error while applying discount code",
            };
        }
    }
}
