import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { IRegisterService } from "@api/interfaces/IRegisterService";
import { LoggedInUser, User } from "@shared/types";
import { hash } from "bcrypt-ts";

export class RegisterService implements IRegisterService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async createUser(User: User): Promise<User | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const userExists: LoggedInUser | undefined = await this.checkExistingUser(User.username, User.email);

            // FIX: De logica was omgekeerd! Als user NIET bestaat, dan kunnen we hem aanmaken
            if (userExists) {
                // User bestaat al, gooi een error
                throw new Error("User already exists with this username or email");
            }
            else {
                // Hash the password using bcrypt (10 salt rounds)
                const hashedPassword: string = await hash(User.password, 10);

                // Add new user to database
                const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                    connection,
                    `
                    INSERT INTO user (username, email, password)
                    VALUES (?, ?, ?)
                    `,
                    User.username,
                    User.email,
                    hashedPassword
                );

                return result.affectedRows > 0 ? User : undefined;
            }
        }
        catch (e: unknown) {
            throw new Error(`Failed to create user: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async checkExistingUser(username: string, email: string): Promise<LoggedInUser | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: LoggedInUser[] = await this._databaseService.query<LoggedInUser[]>(
                connection,
                `
                SELECT username, email
                FROM user
                WHERE username = ?
                OR email = ?
                `,
                username,
                email
            );

            if (!result[0]) {
                return undefined;
            }
            return result[0];
        }
        catch (e: unknown) {
            throw new Error(`Failed to validate user: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
