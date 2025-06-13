import { beforeEach, describe, expect, test, vi } from "vitest";
import { createMockDatabaseService, MockDatabaseService } from "../__helpers__/databaseService.helpers";
import { IUserService } from "@api/interfaces/IUserService";
import { UserService } from "@api/services/UserService";
import { LoggedInUser } from "@shared/types";

beforeEach(() => {
    // Clear and reset all mocks
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("UserService", () => {
    describe("getUserByUserId", () => {
        test("getUserByUserId returns user", async () => {
            // Arrange
            const userService: IUserService = new UserService();
            const mockDatabaseService: MockDatabaseService = createMockDatabaseService();
            mockDatabaseService.query
                .mockResolvedValue([
                    {
                        username: "testuser",
                        email: "test@example.com",
                    },
                ]);

            // Act
            const user: LoggedInUser | undefined = await userService.getUserByUserId(1337);

            // Assert
            expect(mockDatabaseService.query).toBeCalledWith(expect.anything(), expect.anything(), 1337);
            expect(user).toEqual({
                username: "testuser",
                email: "test@example.com",
            });
        });

        test("getUserByUserId should release connection on exception", async () => {
            // Arrange
            const userService: IUserService = new UserService();
            const mockDatabaseService: MockDatabaseService = createMockDatabaseService();
            mockDatabaseService.query.mockImplementation(() => {
                throw new Error();
            });

            // Act
            let throwError: boolean = false;
            try {
                await userService.getUserByUserId(1337);
            }
            catch {
                throwError = true;
            }

            // Assert
            expect(throwError, "getUserByUserId should throw exception").toBe(true);
            expect(mockDatabaseService.poolConnection["release"]).toBeCalled();
        });
    });

    describe("deleteSession", () => {
        test("deleteSession returns true when session deleted successfully", async () => {
            // Arrange
            const userService: IUserService = new UserService();
            const mockDatabaseService: MockDatabaseService = createMockDatabaseService();
            mockDatabaseService.query.mockResolvedValue({ affectedRows: 1 });

            // Act
            const result: boolean = await userService.deleteSession(1337);

            // Assert
            expect(mockDatabaseService.query).toBeCalledWith(expect.anything(), expect.anything(), 1337);
            expect(result).toBe(true);
        });

        test("deleteSession returns false when no session found", async () => {
            // Arrange
            const userService: IUserService = new UserService();
            const mockDatabaseService: MockDatabaseService = createMockDatabaseService();
            mockDatabaseService.query.mockResolvedValue({ affectedRows: 0 });

            // Act
            const result: boolean = await userService.deleteSession(1337);

            // Assert
            expect(mockDatabaseService.query).toBeCalledWith(expect.anything(), expect.anything(), 1337);
            expect(result).toBe(false);
        });

        test("deleteSession should release connection on exception", async () => {
            // Arrange
            const userService: IUserService = new UserService();
            const mockDatabaseService: MockDatabaseService = createMockDatabaseService();
            mockDatabaseService.query.mockImplementation(() => {
                throw new Error();
            });

            // Act
            let throwError: boolean = false;
            try {
                await userService.deleteSession(1337);
            }
            catch {
                throwError = true;
            }

            // Assert
            expect(throwError, "deleteSession should throw exception").toBe(true);
            expect(mockDatabaseService.poolConnection["release"]).toBeCalled();
        });
    });
});
