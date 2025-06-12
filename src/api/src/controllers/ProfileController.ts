import { Request, Response } from "express";
import { ProfileService } from "@api/services/ProfileService";
import { LoggedInUser, User } from "@shared/types";

// Extend the Request interface to include userId using module augmentation
import "express";

declare module "express" {
    interface Request {
        userId?: number;
        sessionId?: string;
        sessionData?: Record<string, unknown>;
    }
}

export class ProfileController {
    private readonly _profileService: ProfileService = new ProfileService();

    public async getUserProfile(req: Request, res: Response): Promise<void> {
        try {
            console.log("ProfileController.getUserProfile called with params:", req.params);

            const userId: number = parseInt(req.params.id);

            if (isNaN(userId)) {
                console.log("Invalid user ID provided:", req.params.id);
                res.status(400).json({ error: "Invalid user ID" });
                return;
            }

            console.log("Fetching profile for user ID:", userId);
            const userProfile: LoggedInUser | undefined = await this._profileService.getUserProfile(userId);

            if (!userProfile) {
                console.log("User profile not found for ID:", userId);
                res.status(404).json({ error: "User not found" });
                return;
            }

            console.log("User profile found:", userProfile);
            res.status(200).json(userProfile);
        }
        catch (error) {
            console.error("Error getting user profile:", error);
            res.status(500).json({ error: "Internal server error", details: error instanceof Error ? error.message : String(error) });
        }
    }

    public async updateUserProfile(req: Request, res: Response): Promise<void> {
        try {
            console.log("ProfileController.updateUserProfile called");

            const userId: number = parseInt(req.params.id);
            const body: Record<string, unknown> = req.body as Record<string, unknown>;

            console.log("User ID:", userId);
            console.log("Request body:", body);

            if (isNaN(userId)) {
                console.log("Invalid user ID provided:", req.params.id);
                res.status(400).json({ error: "Invalid user ID" });
                return;
            }

            // Safely extract and validate user data from request body
            const userData: Partial<User> = {};

            if (body.username !== undefined && body.username !== null) {
                // Check if username is a string or can be reasonably converted to one
                if (typeof body.username === "string" || typeof body.username === "number") {
                    userData.username = String(body.username).trim();
                }
                else {
                    console.log("Invalid username type:", typeof body.username);
                    res.status(400).json({ error: "Username must be a string" });
                    return;
                }
            }

            if (body.email !== undefined && body.email !== null) {
                // Check if email is a string or can be reasonably converted to one
                if (typeof body.email === "string") {
                    userData.email = String(body.email).trim();
                }
                else {
                    console.log("Invalid email type:", typeof body.email);
                    res.status(400).json({ error: "Email must be a string" });
                    return;
                }
            }

            console.log("Extracted user data:", userData);

            // Validate input data
            if (!userData.username && !userData.email) {
                console.log("No valid fields provided for update");
                res.status(400).json({ error: "At least one field (username or email) must be provided" });
                return;
            }

            // Basic validation
            if (userData.username && userData.username.length < 3) {
                console.log("Username too short:", userData.username);
                res.status(400).json({ error: "Username must be at least 3 characters long" });
                return;
            }

            if (userData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
                console.log("Invalid email format:", userData.email);
                res.status(400).json({ error: "Invalid email format" });
                return;
            }

            console.log("Updating profile for user:", userId, "with data:", userData);
            const updatedProfile: LoggedInUser | undefined = await this._profileService.updateUserProfile(userId, userData);

            if (!updatedProfile) {
                console.log("Failed to update profile - user not found or no changes made");
                res.status(404).json({ error: "User not found or no changes made" });
                return;
            }

            console.log("Profile updated successfully:", updatedProfile);
            res.status(200).json(updatedProfile);
        }
        catch (error) {
            console.error("Error updating user profile:", error);

            if (error instanceof Error) {
                if (error.message.includes("already exists")) {
                    res.status(409).json({ error: error.message });
                    return;
                }
            }

            res.status(500).json({
                error: "Internal server error",
                details: error instanceof Error ? error.message : String(error),
            });
        }
    }

    // Route for getting current user's profile (from session)
    public async getCurrentUserProfile(req: Request, res: Response): Promise<void> {
        try {
            console.log("ProfileController.getCurrentUserProfile called");
            console.log("Request userId:", req.userId);
            console.log("Request session:", req.sessionData);

            // Get userId from request (set by sessionMiddleware)
            const userId: number | undefined = req.userId;

            if (!userId) {
                console.log("No userId found in request - user not authenticated");
                res.status(401).json({ error: "Not authenticated" });
                return;
            }

            console.log("Fetching current user profile for userId:", userId);
            const userProfile: LoggedInUser | undefined = await this._profileService.getUserProfile(userId);

            if (!userProfile) {
                console.log("Current user profile not found for userId:", userId);
                res.status(404).json({ error: "User not found" });
                return;
            }

            console.log("Current user profile found:", userProfile);
            res.status(200).json(userProfile);
        }
        catch (error) {
            console.error("Error getting current user profile:", error);
            res.status(500).json({
                error: "Internal server error",
                details: error instanceof Error ? error.message : String(error),
            });
        }
    }

    // Route for updating current user's profile (from session)
    public async updateCurrentUserProfile(req: Request, res: Response): Promise<void> {
        try {
            console.log("ProfileController.updateCurrentUserProfile called");

            const userId: number | undefined = req.userId;
            const body: Record<string, unknown> = req.body as Record<string, unknown>;

            console.log("User ID from session:", userId);
            console.log("Request body:", body);

            if (!userId) {
                console.log("No userId found in request - user not authenticated");
                res.status(401).json({ error: "Not authenticated" });
                return;
            }

            // Safely extract and validate user data from request body
            const userData: Partial<User> = {};

            if (body.username !== undefined && body.username !== null) {
                // Check if username is a string or can be reasonably converted to one
                if (typeof body.username === "string" || typeof body.username === "number") {
                    userData.username = String(body.username).trim();
                }
                else {
                    console.log("Invalid username type:", typeof body.username);
                    res.status(400).json({ error: "Username must be a string" });
                    return;
                }
            }

            if (body.email !== undefined && body.email !== null) {
                // Check if email is a string or can be reasonably converted to one
                if (typeof body.email === "string") {
                    userData.email = String(body.email).trim();
                }
                else {
                    console.log("Invalid email type:", typeof body.email);
                    res.status(400).json({ error: "Email must be a string" });
                    return;
                }
            }

            console.log("Extracted user data:", userData);

            // Validate input data
            if (!userData.username && !userData.email) {
                console.log("No valid fields provided for update");
                res.status(400).json({ error: "At least one field (username or email) must be provided" });
                return;
            }

            // Basic validation
            if (userData.username && userData.username.length < 3) {
                console.log("Username too short:", userData.username);
                res.status(400).json({ error: "Username must be at least 3 characters long" });
                return;
            }

            if (userData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
                console.log("Invalid email format:", userData.email);
                res.status(400).json({ error: "Invalid email format" });
                return;
            }

            console.log("Updating current user profile for userId:", userId, "with data:", userData);
            const updatedProfile: LoggedInUser | undefined = await this._profileService.updateUserProfile(userId, userData);

            if (!updatedProfile) {
                console.log("Failed to update current user profile - user not found or no changes made");
                res.status(404).json({ error: "User not found or no changes made" });
                return;
            }

            console.log("Current user profile updated successfully:", updatedProfile);
            res.status(200).json(updatedProfile);
        }
        catch (error) {
            console.error("Error updating current user profile:", error);

            if (error instanceof Error) {
                if (error.message.includes("already exists")) {
                    res.status(409).json({ error: error.message });
                    return;
                }
            }

            res.status(500).json({
                error: "Internal server error",
                details: error instanceof Error ? error.message : String(error),
            });
        }
    }
}
