import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { IProfileService } from "../interfaces/IProfileService";
import { LoggedInUser, User } from "@shared/types";

export class ProfileService implements IProfileService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async getUserProfile(userId: number): Promise<LoggedInUser | undefined> {
        let connection: PoolConnection | null = null;

        try {
            console.log("ProfileService.getUserProfile called for userId:", userId);

            connection = await this._databaseService.openConnection();
            console.log("Database connection opened successfully");

            const result: LoggedInUser[] = await this._databaseService.query<LoggedInUser[]>(
                connection,
                `
                SELECT id, username, email
                FROM user
                WHERE id = ?
                `,
                [userId] // Pass as array for better parameter binding
            );

            console.log("Database query result:", result);

            if (result.length === 0) {
                console.log("No user found with ID:", userId);
                return undefined;
            }

            const user: LoggedInUser = result[0];
            console.log("User profile retrieved:", user);
            return user;
        }
        catch (e: unknown) {
            console.error("Error in ProfileService.getUserProfile:", e);
            throw new Error(`Failed to get user profile: ${e instanceof Error ? e.message : String(e)}`);
        }
        finally {
            if (connection) {
                console.log("Releasing database connection");
                connection.release();
            }
        }
    }

    public async updateUserProfile(userId: number, userData: Partial<User>): Promise<LoggedInUser | undefined> {
        let connection: PoolConnection | null = null;

        try {
            console.log("ProfileService.updateUserProfile called for userId:", userId, "with data:", userData);

            connection = await this._databaseService.openConnection();
            console.log("Database connection opened successfully");

            // Check if new username/email already exists (if being updated)
            if (userData.username || userData.email) {
                console.log("Checking for existing user with same username/email");
                const existingUser: LoggedInUser | undefined = await this.checkExistingUserForUpdate(
                    connection,
                    userId,
                    userData.username,
                    userData.email
                );

                if (existingUser) {
                    console.log("Found existing user with same username/email:", existingUser);
                    throw new Error("Username or email already exists for another user");
                }
                console.log("No conflicts found - proceeding with update");
            }

            // Build dynamic update query
            const updateFields: string[] = [];
            const values: (string | number)[] = [];

            if (userData.username && userData.username.trim() !== "") {
                updateFields.push("username = ?");
                values.push(userData.username.trim());
                console.log("Will update username to:", userData.username.trim());
            }

            if (userData.email && userData.email.trim() !== "") {
                updateFields.push("email = ?");
                values.push(userData.email.trim());
                console.log("Will update email to:", userData.email.trim());
            }

            if (updateFields.length === 0) {
                console.log("No fields to update");
                throw new Error("No fields to update");
            }

            values.push(userId); // Add userId for WHERE clause

            const updateQuery: string = `
                UPDATE user 
                SET ${updateFields.join(", ")}
                WHERE id = ?
            `;

            console.log("Executing update query:", updateQuery);
            console.log("With values:", values);

            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                updateQuery,
                values
            );

            console.log("Update query result:", result);

            if (result.affectedRows === 0) {
                console.log("No rows affected - user not found or no changes made");
                throw new Error("User not found or no changes made");
            }

            console.log("Profile updated successfully, fetching updated profile");
            // Return updated user profile
            return await this.getUserProfileWithConnection(connection, userId);
        }
        catch (e: unknown) {
            console.error("Error in ProfileService.updateUserProfile:", e);
            throw new Error(`Failed to update user profile: ${e instanceof Error ? e.message : String(e)}`);
        }
        finally {
            if (connection) {
                console.log("Releasing database connection");
                connection.release();
            }
        }
    }

    private async getUserProfileWithConnection(connection: PoolConnection, userId: number): Promise<LoggedInUser | undefined> {
        try {
            console.log("Getting user profile with existing connection for userId:", userId);

            const result: LoggedInUser[] = await this._databaseService.query<LoggedInUser[]>(
                connection,
                `
                SELECT id, username, email
                FROM user
                WHERE id = ?
                `,
                [userId]
            );

            if (result.length === 0) {
                console.log("No user found with ID:", userId);
                return undefined;
            }

            const user: LoggedInUser = result[0];
            console.log("User profile retrieved with connection:", user);
            return user;
        }
        catch (e: unknown) {
            console.error("Error getting user profile with connection:", e);
            throw new Error(`Failed to get user profile: ${e instanceof Error ? e.message : String(e)}`);
        }
    }

    private async checkExistingUserForUpdate(
        connection: PoolConnection,
        currentUserId: number,
        username?: string,
        email?: string
    ): Promise<LoggedInUser | undefined> {
        try {
            console.log("Checking existing user for update - currentUserId:", currentUserId, "username:", username, "email:", email);

            const conditions: string[] = [];
            const values: (string | number)[] = [];

            if (username && username.trim() !== "") {
                conditions.push("username = ?");
                values.push(username.trim());
            }

            if (email && email.trim() !== "") {
                conditions.push("email = ?");
                values.push(email.trim());
            }

            if (conditions.length === 0) {
                console.log("No conditions to check");
                return undefined;
            }

            values.push(currentUserId); // Add current user ID to exclude from check

            const query: string = `
                SELECT id, username, email
                FROM user
                WHERE (${conditions.join(" OR ")})
                AND id != ?
            `;

            console.log("Executing conflict check query:", query);
            console.log("With values:", values);

            const result: LoggedInUser[] = await this._databaseService.query<LoggedInUser[]>(
                connection,
                query,
                values
            );

            console.log("Conflict check result:", result);
            return result.length > 0 ? result[0] : undefined;
        }
        catch (e: unknown) {
            console.error("Error checking existing user for update:", e);
            throw new Error(`Failed to check existing user for update: ${e instanceof Error ? e.message : String(e)}`);
        }
    }
}
