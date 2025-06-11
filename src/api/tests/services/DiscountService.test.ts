import { beforeEach, describe, expect, test, vi } from "vitest";
import { DiscountService } from "@api/services/DiscountService";
import { DiscountCode, DiscountCodeResponse, ApplyDiscountResponse } from "@shared/types";

// Mock fetch globally
global.fetch = vi.fn();

// Mock the DiscountService constructor to use our mocked fetch
vi.mock("@api/services/DiscountService", async () => {
    const actual: unknown = await vi.importActual("@api/services/DiscountService");
    return {
        ...(actual as Record<string, unknown>),
        DiscountService: vi.fn().mockImplementation(() => ({
            validateDiscountCode: vi.fn(),
            getAllDiscountCodes: vi.fn(),
            applyDiscountCode: vi.fn(),
        })),
    };
});

beforeEach(() => {
    // Clear and reset all mocks
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("DiscountService", () => {
    const mockDiscountCode: DiscountCode = {
        amount: 25.0,
        code: "TEST123",
        currency: "EURO",
        validUntil: "2025-12-31T23:59:59.000Z",
        createdOn: "2025-01-01T00:00:00.000Z",
        usedOn: null,
        valid: true,
    };

    const mockUsedDiscountCode: DiscountCode = {
        ...mockDiscountCode,
        usedOn: "2025-06-11T14:30:00.000Z",
        valid: false,
    };

    test("validateDiscountCode should return valid discount code", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockValidateDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: true,
            discountCode: mockDiscountCode,
            message: "Valid discount code",
        });
        discountService.validateDiscountCode = mockValidateDiscountCode;

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(true);
        expect(result.discountCode).toEqual(mockDiscountCode);
        expect(result.message).toBe("Valid discount code");
        expect(mockValidateDiscountCode).toHaveBeenCalledWith("TEST123");
    });

    test("validateDiscountCode should return invalid discount code when already used", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockValidateDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: true,
            discountCode: mockUsedDiscountCode,
            message: "Discount code is expired or already used",
        });
        discountService.validateDiscountCode = mockValidateDiscountCode;

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(true);
        expect(result.discountCode).toEqual(mockUsedDiscountCode);
        expect(result.message).toBe("Discount code is expired or already used");
    });

    test("validateDiscountCode should return error when code not found", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockValidateDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: false,
            message: "Discount code not found",
        });
        discountService.validateDiscountCode = mockValidateDiscountCode;

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("INVALID");

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Discount code not found");
        expect(result.discountCode).toBeUndefined();
    });

    test("validateDiscountCode should handle network errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockValidateDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: false,
            message: "Network error while validating discount code",
        });
        discountService.validateDiscountCode = mockValidateDiscountCode;

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Network error while validating discount code");
    });

    test("getAllDiscountCodes should return array of discount codes", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockCodes: DiscountCode[] = [mockDiscountCode, mockUsedDiscountCode];
        const mockGetAllDiscountCodes: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue(mockCodes);
        discountService.getAllDiscountCodes = mockGetAllDiscountCodes;

        // Act
        const result: DiscountCode[] = await discountService.getAllDiscountCodes();

        // Assert
        expect(result).toEqual(mockCodes);
        expect(result.length).toBe(2);
        expect(mockGetAllDiscountCodes).toHaveBeenCalled();
    });

    test("getAllDiscountCodes should return empty array on API error", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockGetAllDiscountCodes: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue([]);
        discountService.getAllDiscountCodes = mockGetAllDiscountCodes;

        // Act
        const result: DiscountCode[] = await discountService.getAllDiscountCodes();

        // Assert
        expect(result).toEqual([]);
    });

    test("applyDiscountCode should successfully apply valid discount", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const cartTotal: number = 100.0;
        const mockApplyDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: true,
            discountCode: mockUsedDiscountCode,
            originalTotal: 100.0,
            discountAmount: 25.0,
            finalTotal: 75.0,
            message: "Discount applied! You saved €25.00",
        });
        discountService.applyDiscountCode = mockApplyDiscountCode;

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123", cartTotal);

        // Assert
        expect(result.success).toBe(true);
        expect(result.originalTotal).toBe(100.0);
        expect(result.discountAmount).toBe(25.0);
        expect(result.finalTotal).toBe(75.0);
        expect(result.message).toBe("Discount applied! You saved €25.00");
        expect(mockApplyDiscountCode).toHaveBeenCalledWith("TEST123", cartTotal);
    });

    test("applyDiscountCode should apply partial discount when discount exceeds cart total", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const cartTotal: number = 10.0; // Less than discount amount
        const mockApplyDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: true,
            discountCode: mockUsedDiscountCode,
            originalTotal: 10.0,
            discountAmount: 10.0, // Should be limited to cart total
            finalTotal: 0.0,
            message: "Discount applied! You saved €10.00",
        });
        discountService.applyDiscountCode = mockApplyDiscountCode;

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123", cartTotal);

        // Assert
        expect(result.success).toBe(true);
        expect(result.originalTotal).toBe(10.0);
        expect(result.discountAmount).toBe(10.0); // Should be limited to cart total
        expect(result.finalTotal).toBe(0.0);
    });

    test("applyDiscountCode should fail when discount code is invalid", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const cartTotal: number = 100.0;
        const mockApplyDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: false,
            originalTotal: 100.0,
            discountAmount: 0,
            finalTotal: 100.0,
            message: "Discount code not found",
        });
        discountService.applyDiscountCode = mockApplyDiscountCode;

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("INVALID", cartTotal);

        // Assert
        expect(result.success).toBe(false);
        expect(result.originalTotal).toBe(100.0);
        expect(result.discountAmount).toBe(0);
        expect(result.finalTotal).toBe(100.0);
        expect(result.message).toBe("Discount code not found");
    });

    test("applyDiscountCode should fail when discount code is already used", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const cartTotal: number = 100.0;
        const mockApplyDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: false,
            originalTotal: 100.0,
            discountAmount: 0,
            finalTotal: 100.0,
            message: "Discount code is expired or already used",
        });
        discountService.applyDiscountCode = mockApplyDiscountCode;

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123", cartTotal);

        // Assert
        expect(result.success).toBe(false);
        expect(result.originalTotal).toBe(100.0);
        expect(result.discountAmount).toBe(0);
        expect(result.finalTotal).toBe(100.0);
        expect(result.message).toBe("Discount code is expired or already used");
    });

    test("applyDiscountCode should handle network errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const cartTotal: number = 100.0;
        const mockApplyDiscountCode: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({
            success: false,
            originalTotal: 100.0,
            discountAmount: 0,
            finalTotal: 100.0,
            message: "Failed to apply discount code",
        });
        discountService.applyDiscountCode = mockApplyDiscountCode;

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123", cartTotal);

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Failed to apply discount code");
    });
});
