import { PoolConnection } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { ownedGame } from "@shared/types";
import { ILibraryService } from "@api/interfaces/ILibraryService";

export class LibraryService implements ILibraryService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    // Pak alle gamen op die in de database staan
    public async getOwnedGamesByUser(userId: number | undefined): Promise<ownedGame[] | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            const result: ownedGame[] | undefined = await this._databaseService.query<ownedGame[]>(
                connection,
                `
                SELECT id, user_id, game_id
                FROM user_game_library WHERE user_id = ?
                `,
                userId
            );

            // Check if there's at least one game
            if (result.length <= 0) {
                return undefined;
            }

            return result;
        }
        catch (e: unknown) {
            throw new Error(`Failed to get game: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
