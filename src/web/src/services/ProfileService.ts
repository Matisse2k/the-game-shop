import { LoggedInUser, User } from "@shared/types";

export class ProfileService {
    private readonly baseUrl: string;

    public constructor() {
        // Use environment variable or fallback to localhost
        const apiUrl: string = import.meta.env.VITE_API_URL || "http://localhost:3001";
        this.baseUrl = apiUrl;

        console.log("ProfileService initialized with baseUrl:", this.baseUrl);
    }

    /**
     * Get the current logged-in user's profile
     */
    public async getCurrentUserProfile(): Promise<LoggedInUser | undefined> {
        try {
            console.log("ProfileService.getCurrentUserProfile called");
            console.log("Making request to:", `${this.baseUrl}/profile`);

            const response: Response = await fetch(`${this.baseUrl}/profile`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include", // Important: Include cookies for session
            });

            console.log("Response status:", response.status);

            // Log headers in a type-safe way
            const headerObj: Record<string, string> = {};
            response.headers.forEach((value, key) => {
                headerObj[key] = value;
            });
            console.log("Response headers:", headerObj);

            if (!response.ok) {
                const errorText: string = await response.text();
                console.error(`HTTP ${response.status}:`, errorText);

                if (response.status === 401) {
                    throw new Error("Not authenticated. Please log in first.");
                }
                else if (response.status === 404) {
                    throw new Error("Profile not found.");
                }
                else if (response.status >= 500) {
                    throw new Error("Server error. Please try again later.");
                }
                else {
                    throw new Error(`Failed to load profile: ${errorText}`);
                }
            }

            const data: LoggedInUser = await response.json() as LoggedInUser;
            console.log("Profile data received:", data);
            return data;
        }
        catch (error) {
            console.error("Error in getCurrentUserProfile:", error);

            if (error instanceof TypeError && error.message.includes("fetch")) {
                throw new Error("Network error. Please check if the API server is running.");
            }

            throw error;
        }
    }

    /**
     * Update the current logged-in user's profile
     */
    public async updateCurrentUserProfile(userData: Partial<User>): Promise<LoggedInUser | undefined> {
        try {
            console.log("ProfileService.updateCurrentUserProfile called with:", userData);
            console.log("Making request to:", `${this.baseUrl}/profile`);

            const response: Response = await fetch(`${this.baseUrl}/profile`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include", // Important: Include cookies for session
                body: JSON.stringify(userData),
            });

            console.log("Update response status:", response.status);

            if (!response.ok) {
                const errorText: string = await response.text();
                console.error(`HTTP ${response.status}:`, errorText);

                let errorData: { error?: string;[key: string]: unknown };
                try {
                    errorData = JSON.parse(errorText) as { error?: string;[key: string]: unknown };
                }
                catch {
                    errorData = { error: errorText };
                }

                if (response.status === 401) {
                    throw new Error("Not authenticated. Please log in first.");
                }
                else if (response.status === 400) {
                    throw new Error(errorData.error || "Invalid input data.");
                }
                else if (response.status === 409) {
                    throw new Error(errorData.error || "Username or email already exists.");
                }
                else if (response.status === 404) {
                    throw new Error("Profile not found.");
                }
                else if (response.status >= 500) {
                    throw new Error("Server error. Please try again later.");
                }
                else {
                    throw new Error(errorData.error || `Failed to update profile: ${errorText}`);
                }
            }

            const data: LoggedInUser = await response.json() as LoggedInUser;
            console.log("Updated profile data received:", data);
            return data;
        }
        catch (error) {
            console.error("Error in updateCurrentUserProfile:", error);

            if (error instanceof TypeError && error.message.includes("fetch")) {
                throw new Error("Network error. Please check if the API server is running.");
            }

            throw error;
        }
    }

    /**
     * Get any user's profile by ID (admin function)
     */
    public async getUserProfile(userId: number): Promise<LoggedInUser | undefined> {
        try {
            console.log("ProfileService.getUserProfile called for userId:", userId);
            console.log("Making request to:", `${this.baseUrl}/profile/${userId}`);

            const response: Response = await fetch(`${this.baseUrl}/profile/${userId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include", // Important: Include cookies for session
            });

            console.log("Response status:", response.status);

            if (!response.ok) {
                const errorText: string = await response.text();
                console.error(`HTTP ${response.status}:`, errorText);

                if (response.status === 401) {
                    throw new Error("Not authenticated. Please log in first.");
                }
                else if (response.status === 404) {
                    throw new Error("User not found.");
                }
                else if (response.status >= 500) {
                    throw new Error("Server error. Please try again later.");
                }
                else {
                    throw new Error(`Failed to load user profile: ${errorText}`);
                }
            }

            const data: LoggedInUser = await response.json() as LoggedInUser;
            console.log("User profile data received:", data);
            return data;
        }
        catch (error) {
            console.error("Error in getUserProfile:", error);

            if (error instanceof TypeError && error.message.includes("fetch")) {
                throw new Error("Network error. Please check if the API server is running.");
            }

            throw error;
        }
    }

    /**
     * Update any user's profile by ID (admin function)
     */
    public async updateUserProfile(userId: number, userData: Partial<User>): Promise<LoggedInUser | undefined> {
        try {
            console.log("ProfileService.updateUserProfile called for userId:", userId, "with:", userData);
            console.log("Making request to:", `${this.baseUrl}/profile/${userId}`);

            const response: Response = await fetch(`${this.baseUrl}/profile/${userId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include", // Important: Include cookies for session
                body: JSON.stringify(userData),
            });

            console.log("Update response status:", response.status);

            if (!response.ok) {
                const errorText: string = await response.text();
                console.error(`HTTP ${response.status}:`, errorText);

                let errorData: { error?: string;[key: string]: unknown };
                try {
                    errorData = JSON.parse(errorText) as { error?: string;[key: string]: unknown };
                }
                catch {
                    errorData = { error: errorText };
                }

                if (response.status === 401) {
                    throw new Error("Not authenticated. Please log in first.");
                }
                else if (response.status === 400) {
                    throw new Error(errorData.error || "Invalid input data.");
                }
                else if (response.status === 409) {
                    throw new Error(errorData.error || "Username or email already exists.");
                }
                else if (response.status === 404) {
                    throw new Error("User not found.");
                }
                else if (response.status >= 500) {
                    throw new Error("Server error. Please try again later.");
                }
                else {
                    throw new Error(errorData.error || `Failed to update user profile: ${errorText}`);
                }
            }

            const data: LoggedInUser = await response.json() as LoggedInUser;
            console.log("Updated user profile data received:", data);
            return data;
        }
        catch (error) {
            console.error("Error in updateUserProfile:", error);

            if (error instanceof TypeError && error.message.includes("fetch")) {
                throw new Error("Network error. Please check if the API server is running.");
            }

            throw error;
        }
    }

    /**
     * Debug method to check API connectivity
     */
    public async checkApiConnection(): Promise<{ status: string; url: string; timestamp: string }> {
        try {
            console.log("Checking API connection...");
            console.log("API Base URL:", this.baseUrl);

            // Try to ping the root API endpoint or a health check endpoint
            const response: Response = await fetch(`${this.baseUrl}/health`, {
                method: "GET",
                credentials: "include",
            });

            return {
                status: response.ok ? "connected" : `error_${response.status}`,
                url: this.baseUrl,
                timestamp: new Date().toISOString(),
            };
        }
        catch (error) {
            console.error("API connection check failed:", error);
            return {
                status: "disconnected",
                url: this.baseUrl,
                timestamp: new Date().toISOString(),
            };
        }
    }
}
