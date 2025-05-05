import { IGetGameService, GameImage } from "@api/interfaces/IGetGameService";
import { PoolConnection } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";

type GameImageQueryResult = {
    id: number;
    image: string;
    title: string;
};

export class ProductService implements IGetGameService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async getAllGameImages(): Promise<GameImage[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: GameImageQueryResult[] = await this._databaseService.query<GameImageQueryResult[]>(
                connection,
                `
                SELECT id, image, title
                FROM game
                `
            );

            return result.map(row => ({
                id: row.id,
                image: row.image,
                title: row.title
            }));
        }
        catch (e: unknown) {
            throw new Error(`Failed to get game images: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async getGameImageById(id: number): Promise<GameImage | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: GameImageQueryResult[] = await this._databaseService.query<GameImageQueryResult[]>(
                connection,
                `
                SELECT id, image, title
                FROM game
                WHERE id = ?
                `,
                id
            );

            if (result.length === 0) return undefined;

            return {
                id: result[0].id,
                image: result[0].image,
                title: result[0].title
            };
        }
        catch (e: unknown) {
            throw new Error(`Failed to get game image by ID: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
