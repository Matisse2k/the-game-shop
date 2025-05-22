import { PoolConnection } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { Game } from "@shared/types";

export class LibraryService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    // Pak alle gamen op die in de database staan
    public async getGamesByUser(): Promise<Game[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            const result: Game[] = await this._databaseService.query<Game[]>(
                connection,
                `
                SELECT id, title, description, image, price, genre
                FROM game
                `
            );

            return result.map(row => ({
                id: row.id,
                title: row.title,
                description: row.description,
                image: row.image,
                price: row.price,
                genre: row.genre,
            }));
        }
        catch (e: unknown) {
            throw new Error(`Failed to get all games: ${e}`);
        }
        finally {
            connection.release();
        }
    }

}
