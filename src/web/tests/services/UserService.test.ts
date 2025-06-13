import { beforeEach, describe, expect, test, vi } from "vitest";
import { UserService } from "@web/services/UserService";
import { LoggedInUser } from "@shared/types";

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

describe("UserService (Frontend)", () => {
    const mockLoggedInUser: LoggedInUser = {
        id: "1",
        username: "testuser",
        email: "test@example.com",
    };

    describe("getUser", () => {
        test("should successfully fetch user data", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: vi.fn().mockResolvedValue(mockLoggedInUser),
            } as unknown as Response);

            // Act
            const result: LoggedInUser | undefined = await userService.getUser();

            // Assert
            expect(result).toEqual(mockLoggedInUser);
            expect(mockFetch).toHaveBeenCalledWith(
                `${mockApiUrl}user`,
                expect.objectContaining({
                    credentials: "include",
                })
            );
        });

        test("should return undefined when user not found (404)", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
                statusText: "Not Found",
            } as Response);

            // Spy on console.error to verify error logging
            const consoleErrorSpy: ReturnType<typeof vi.spyOn> = vi.spyOn(console, "error").mockImplementation(() => {});

            // Act
            const result: LoggedInUser | undefined = await userService.getUser();

            // Assert
            expect(result).toBeUndefined();
            expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to fetch user data:", "Not Found");
            expect(mockFetch).toHaveBeenCalledWith(
                `${mockApiUrl}user`,
                expect.objectContaining({
                    credentials: "include",
                })
            );

            // Cleanup
            consoleErrorSpy.mockRestore();
        });

        test("should return undefined when server error occurs (500)", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                statusText: "Internal Server Error",
            } as Response);

            // Spy on console.error
            const consoleErrorSpy: ReturnType<typeof vi.spyOn> = vi.spyOn(console, "error").mockImplementation(() => {});

            // Act
            const result: LoggedInUser | undefined = await userService.getUser();

            // Assert
            expect(result).toBeUndefined();
            expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to fetch user data:", "Internal Server Error");

            // Cleanup
            consoleErrorSpy.mockRestore();
        });

        test("should handle network errors", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockRejectedValueOnce(new Error("Network error"));

            // Act & Assert
            await expect(userService.getUser()).rejects.toThrow("Network error");
            expect(mockFetch).toHaveBeenCalledWith(
                `${mockApiUrl}user`,
                expect.objectContaining({
                    credentials: "include",
                })
            );
        });

        test("should handle empty response body", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: vi.fn().mockResolvedValue(undefined),
            } as unknown as Response);

            // Act
            const result: LoggedInUser | undefined = await userService.getUser();

            // Assert
            expect(result).toBeUndefined();
        });
    });

    describe("deleteUserSession", () => {
        test("should successfully delete user session", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: true,
                status: 200,
            } as Response);

            // Act
            const result: boolean | undefined = await userService.deleteUserSession();

            // Assert
            expect(result).toBe(true);
            expect(mockFetch).toHaveBeenCalledWith(
                `${mockApiUrl}usersession`,
                expect.objectContaining({
                    method: "DELETE",
                    credentials: "include",
                })
            );
        });

        test("should return false when session deletion fails (404)", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
                statusText: "Not Found",
            } as Response);

            // Spy on console.error
            const consoleErrorSpy: ReturnType<typeof vi.spyOn> = vi.spyOn(console, "error").mockImplementation(() => {});

            // Act
            const result: boolean | undefined = await userService.deleteUserSession();

            // Assert
            expect(result).toBe(false);
            expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to fetch user data:", "Not Found");
            expect(mockFetch).toHaveBeenCalledWith(
                `${mockApiUrl}usersession`,
                expect.objectContaining({
                    method: "DELETE",
                    credentials: "include",
                })
            );

            // Cleanup
            consoleErrorSpy.mockRestore();
        });

        test("should return false when server error occurs (500)", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                statusText: "Internal Server Error",
            } as Response);

            // Spy on console.error
            const consoleErrorSpy: ReturnType<typeof vi.spyOn> = vi.spyOn(console, "error").mockImplementation(() => {});

            // Act
            const result: boolean | undefined = await userService.deleteUserSession();

            // Assert
            expect(result).toBe(false);
            expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to fetch user data:", "Internal Server Error");

            // Cleanup
            consoleErrorSpy.mockRestore();
        });

        test("should handle network errors", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockRejectedValueOnce(new Error("Network connection failed"));

            // Act & Assert
            await expect(userService.deleteUserSession()).rejects.toThrow("Network connection failed");
            expect(mockFetch).toHaveBeenCalledWith(
                `${mockApiUrl}usersession`,
                expect.objectContaining({
                    method: "DELETE",
                    credentials: "include",
                })
            );
        });

        test("should handle unauthorized access (401)", async () => {
            // Arrange
            const userService: UserService = new UserService();
            const mockFetch: ReturnType<typeof vi.fn> = vi.mocked(fetch);
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 401,
                statusText: "Unauthorized",
            } as Response);

            // Spy on console.error
            const consoleErrorSpy: ReturnType<typeof vi.spyOn> = vi.spyOn(console, "error").mockImplementation(() => {});

            // Act
            const result: boolean | undefined = await userService.deleteUserSession();

            // Assert
            expect(result).toBe(false);
            expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to fetch user data:", "Unauthorized");

            // Cleanup
            consoleErrorSpy.mockRestore();
        });
    });
});
