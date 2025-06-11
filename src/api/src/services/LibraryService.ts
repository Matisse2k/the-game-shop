import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { Game, ownedGame } from "@shared/types";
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

    // Pak alle gamen op die in de database staan
    public async getFavoritedGamesByUser(userId: number | undefined): Promise<ownedGame[] | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            const result: ownedGame[] | undefined = await this._databaseService.query<ownedGame[]>(
                connection,
                `
                SELECT id, user_id, game_id
                FROM user_game_favorite_library WHERE user_id = ?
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

    public async getGameById(id: number): Promise<Game | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: Game[] = await this._databaseService.query<Game[]>(
                connection,
                `
                    SELECT id, image, title, description, price, genre, url
                    FROM game
                    WHERE id = ?
                    `,
                id
            );

            if (result.length === 0) {
                return undefined;
            }

            return {
                id: result[0].id,
                image: result[0].image,
                title: result[0].title,
                description: result[0].description,
                price: result[0].price,
                genre: result[0].genre,
                url: result[0].url,
            };
        }
        catch (e: unknown) {
            throw new Error(`Failed to get game image by ID: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async addGameFavorite(game_id: number, user_id: number): Promise<boolean | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Remove game from regular library
            await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                DELETE FROM user_game_library
                WHERE game_id = ?
                `,
                game_id
            );

            // Add game to favorites
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO user_game_favorite_library (game_id, user_id)
                VALUES (?, ?)
                `,
                game_id,
                user_id
            );

            return result.affectedRows > 0 ? true : false;
        }
        catch (e: unknown) {
            throw new Error(`Failed to delete session: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async deleteGameFavorite(game_id: number, user_id: number): Promise<boolean | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Remove game from favorites
            await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                DELETE FROM user_game_favorite_library
                WHERE game_id = ?
                `,
                game_id
            );

            // Add game to regular library
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO user_game_library (game_id, user_id)
                VALUES (?, ?)
                `,
                game_id,
                user_id
            );

            return result.affectedRows > 0 ? true : false;
        }
        catch (e: unknown) {
            throw new Error(`Failed to delete session: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
