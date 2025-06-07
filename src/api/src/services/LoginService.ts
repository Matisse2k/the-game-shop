import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { ILoginService } from "@api/interfaces/ILoginService";
import { compare } from "bcrypt-ts";
import crypto from "crypto";

type userIdResult = {
    id: number;
    password: string;
};

export class LoginService implements ILoginService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async getUserByUsernameAndPassword(username: string, password: string): Promise<number | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: userIdResult[] = await this._databaseService.query<userIdResult[]>(
                connection,
                `
                SELECT id, password
                FROM user
                WHERE username = ?
                `,
                username
            );
            // Check if user exists
            if (result.length !== 1) {
                return undefined;
            }

            const storedHashedPassword: string = result[0].password;
            const isMatch: boolean = await compare(password, storedHashedPassword);
            if (!isMatch) {
                return undefined;
            }

            return result[0].id;
        }
        catch (e: unknown) {
            throw new Error(`Failed to validate user: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async createSession(userId: number): Promise<string | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Delete any existing sessions for this user
            await this._databaseService.query(
                connection,
                "DELETE FROM session WHERE userId = ?",
                userId
            );

            // Generate a new session ID
            const sessionId: string = crypto.randomUUID();

            // Insert the new session
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO session (id, userId)
                VALUES (?, ?)
                `,
                sessionId,
                userId
            );

            return result.affectedRows > 0 ? sessionId : undefined;
        }
        catch (e: unknown) {
            throw new Error(`Failed to create session: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
