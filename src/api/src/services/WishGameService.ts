import { IPostGameFavoriteService } from "@api/interfaces/IPostGamesFavoriteService";
import { PoolConnection } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";

type GameFavoriteQueryResult = {
    id: number;
    user_id: number;
    game_id: number;
    favorite: boolean;
};

export class FavoriteGameService implements IPostGameFavoriteService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async postGameFavorite(id: number, userId: number): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            await this._databaseService.query(
                connection,
                `
                INSERT INTO wishlist (user_id, game_id, wishlist)
                VALUES (?, ?, ?)
                `,
                userId, id, true
            );
        }
        catch (e: unknown) {
            throw new Error(`Failed to post game favorite: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async deleteGameFavorite(id: number): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            await this._databaseService.query(
                connection,
                `
                DELETE FROM wishlist
                WHERE id = ?
                `,
                id
            );
        }
        catch (e: unknown) {
            throw new Error(`Failed to delete game favorite: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async getFavoritesByUser(userId: number): Promise<GameFavoriteQueryResult[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            const results: GameFavoriteQueryResult[] = await this._databaseService.query<GameFavoriteQueryResult[]>(
                connection,
                `
                SELECT wishlist.id, wishlist.user_id, game.id as game_id, game.image, game.title, game.price, game.description, wishlist.wishlist
                FROM wishlist
                JOIN game ON wishlist.game_id = game.id
                WHERE user_id = ?
                `,
                userId
            );
            return results;
        }
        catch (e: unknown) {
            throw new Error(`Failed to fetch favorites: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
