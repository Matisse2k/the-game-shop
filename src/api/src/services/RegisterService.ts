import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { IRegisterService } from "@api/interfaces/IRegisterService";
import { User } from "@shared/types";

export class RegisterService implements IRegisterService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async createUser(User: User): Promise<User | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO user (username, email, password)
                VALUES (?, ?, SHA2(?, 256))
                `,
                User.username,
                User.email,
                User.password
            );

            return result.affectedRows > 0 ? User : undefined;
        }
        catch (e: unknown) {
            throw new Error(`Failed to create session: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
