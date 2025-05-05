import { PoolConnection } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { IUserService } from "@api/interfaces/IUserService";
import { LoggedInUser } from "@shared/types";

export class UserService implements IUserService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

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
}
