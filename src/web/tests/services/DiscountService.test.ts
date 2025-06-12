import { beforeEach, describe, expect, test, vi } from "vitest";
import { DiscountService } from "@web/services/DiscountService";
import { DiscountCode, DiscountCodeResponse, ApplyDiscountResponse } from "@shared/types";

// Mock fetch globally
global.fetch = vi.fn();

// Mock VITE_API_URL
const mockApiUrl: string = "http://localhost:3000/api/";
vi.stubGlobal("VITE_API_URL", mockApiUrl);

beforeEach(() => {
    // Clear and reset all mocks
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("DiscountService (Frontend)", () => {
    const mockDiscountCode: DiscountCode = {
        amount: 25.0,
        code: "TEST123",
        currency: "EURO",
        validUntil: "2025-12-31T23:59:59.000Z",
        createdOn: "2025-01-01T00:00:00.000Z",
        usedOn: null,
        valid: true,
    };

    const mockDiscountCodeResponse: DiscountCodeResponse = {
        success: true,
        discountCode: mockDiscountCode,
        message: "Valid discount code",
    };

    const mockApplyDiscountResponse: ApplyDiscountResponse = {
        success: true,
        discountCode: mockDiscountCode,
        originalTotal: 100.0,
        discountAmount: 25.0,
        finalTotal: 75.0,
        message: "Discount applied! You saved €25.00",
    };

    test("validateDiscountCode should successfully validate discount code", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: vi.fn().mockResolvedValue(mockDiscountCodeResponse),
        } as unknown as Response);

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("TEST123");

        // Assert
        expect(result).toEqual(mockDiscountCodeResponse);
        expect(mockFetch).toHaveBeenCalledWith(
            `${mockApiUrl}discount/validate/TEST123`,
            expect.objectContaining({
                method: "GET",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
            })
        );
    });

    test("validateDiscountCode should handle 404 error", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 404,
        } as Response);

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("INVALID");

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Discount code not found");
    });

    test("validateDiscountCode should handle other HTTP errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 500,
        } as Response);

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Failed to validate discount code");
    });

    test("validateDiscountCode should handle network errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockRejectedValueOnce(new Error("Network error"));

        // Act
        const result: DiscountCodeResponse = await discountService.validateDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Network error while validating discount code");
    });

    test("getAllDiscountCodes should return array of discount codes", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockCodes: DiscountCode[] = [mockDiscountCode];
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: vi.fn().mockResolvedValue(mockCodes),
        } as unknown as Response);

        // Act
        const result: DiscountCode[] = await discountService.getAllDiscountCodes();

        // Assert
        expect(result).toEqual(mockCodes);
        expect(mockFetch).toHaveBeenCalledWith(
            `${mockApiUrl}discount/all`,
            expect.objectContaining({
                method: "GET",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
            })
        );
    });

    test("getAllDiscountCodes should return empty array on HTTP error", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 500,
        } as Response);

        // Act
        const result: DiscountCode[] = await discountService.getAllDiscountCodes();

        // Assert
        expect(result).toEqual([]);
    });

    test("getAllDiscountCodes should handle network errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockRejectedValueOnce(new Error("Network error"));

        // Act
        const result: DiscountCode[] = await discountService.getAllDiscountCodes();

        // Assert
        expect(result).toEqual([]);
    });

    test("applyDiscountCode should successfully apply discount", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: vi.fn().mockResolvedValue(mockApplyDiscountResponse),
        } as unknown as Response);

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123");

        // Assert
        expect(result).toEqual(mockApplyDiscountResponse);
        expect(mockFetch).toHaveBeenCalledWith(
            `${mockApiUrl}discount/apply`,
            expect.objectContaining({
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: "TEST123" }),
            })
        );
    });

    test("applyDiscountCode should handle 404 error", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 404,
        } as Response);

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("INVALID");

        // Assert
        expect(result.success).toBe(false);
        expect(result.originalTotal).toBe(0);
        expect(result.discountAmount).toBe(0);
        expect(result.finalTotal).toBe(0);
        expect(result.message).toBe("Discount code not found");
    });

    test("applyDiscountCode should handle other HTTP errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 400,
        } as Response);

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(false);
        expect(result.message).toBe("Failed to apply discount code");
    });

    test("applyDiscountCode should handle network errors", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockRejectedValueOnce(new Error("Network error"));

        // Act
        const result: ApplyDiscountResponse = await discountService.applyDiscountCode("TEST123");

        // Assert
        expect(result.success).toBe(false);
        expect(result.originalTotal).toBe(0);
        expect(result.discountAmount).toBe(0);
        expect(result.finalTotal).toBe(0);
        expect(result.message).toBe("Network error while applying discount code");
    });

    test("applyDiscountCode should send the code exactly as provided", async () => {
        // Arrange
        const discountService: DiscountService = new DiscountService();
        const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: vi.fn().mockResolvedValue(mockApplyDiscountResponse),
        } as unknown as Response);

        // Act
        await discountService.applyDiscountCode("  test123  ");

        // Assert
        expect(mockFetch).toHaveBeenCalledWith(
            expect.any(String),
            expect.objectContaining({
                body: JSON.stringify({ code: "  test123  " }),
            })
        );
    });
});
