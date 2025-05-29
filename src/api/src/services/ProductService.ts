import { IGetGameService, GameImage } from "@api/interfaces/IGetGameService";
import { PoolConnection } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";

type GameImageQueryResult = {
    id: number;
    image: string;
    title: string;
    description: string;
    price: number;
    genre: string;
};

type GameQueryResult = {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    genre: string;
};

export class ProductService implements IGetGameService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async getAllGameImages(): Promise<GameImage[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: GameImageQueryResult[] = await this._databaseService.query<GameImageQueryResult[]>(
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
            throw new Error(`Failed to get game images: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    // Pak alle gamen op die in de database staan
    public async getAllGames(): Promise<GameImage[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            const result: GameQueryResult[] = await this._databaseService.query<GameQueryResult[]>(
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

    // Pak een game op met een bepaalde id
    public async getGameById(id: number): Promise<GameImage | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();
        try {
            const result: GameQueryResult[] = await this._databaseService.query<GameQueryResult[]>(
                connection,
                `
                SELECT id, title, description, image, price, genre
                FROM game
                WHERE id = ?
                `,
                id
            );

            if (result.length === 0) return undefined;

            return {
                id: result[0].id,
                title: result[0].title,
                description: result[0].description,
                image: result[0].image,
                price: result[0].price,
                genre: result[0].genre,
            };
        }
        catch (e: unknown) {
            throw new Error(`Failed to get game by ID: ${e}`);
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
                SELECT id, image, title, description, price, genre
                FROM game
                WHERE id = ?
                `,
                id
            );

            if (result.length === 0) return undefined;

            return {
                id: result[0].id,
                image: result[0].image,
                title: result[0].title,
                description: result[0].description,
                price: result[0].price,
                genre: result[0].genre,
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
