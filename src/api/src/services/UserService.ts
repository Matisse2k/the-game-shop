import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { IUserService } from "@api/interfaces/IUserService";
import { LoggedInUser } from "@shared/types";

export class UserService implements IUserService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Retrieves a user's information (username and email) by their user id.
     *
     * @param userId - The id of the user.
     * @returns A `LoggedInUser` object containing the user's data, or `undefined` if the user is not found.
     * @throws An error if the database query fails.
    */
    public async getUserByUserId(userId: number): Promise<LoggedInUser | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: LoggedInUser[] = await this._databaseService.query<LoggedInUser[]>(
                connection,
                `
                    SELECT username, email
                    FROM user
                    WHERE id = ?
                    `,
                userId
            );

            if (result.length !== 1) {
                return undefined;
            }

            // Return the user info
            return result[0];
        }
        catch (e: unknown) {
            throw new Error(`Failed to create session: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    /**
     * Deletes the user session (logout) for the specified user id.
     *
      * @param userId - The id of the user whose session should be deleted.
      * @returns `true` if the session was successfully deleted, or `false` if no rows were affected.
      * @throws An error if the database query fails.
    */
    public async deleteSession(userId: number | undefined): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                DELETE FROM session
                WHERE userId = ?
                `,
                userId
            );

            return result.affectedRows > 0;
        }
        catch (e: unknown) {
            throw new Error(`Failed to delete session: ${e}`);
        }
        finally {
            connection.release();
        }
    };
}
