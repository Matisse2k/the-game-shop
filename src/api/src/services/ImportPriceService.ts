import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { IImportPriceService } from "@api/interfaces/IImportPriceService";

type GameId = {
    id: number;
};

type ExternalGamePriceResponse = {
    price: number;
    productId: string;
    currency: string;
    validUntil: string;
};

export class ImportPriceService implements IImportPriceService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async updateGamePrice(): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const games: GameId[] = await this.getGames();

            for (const game of games) {
                const priceInfo: ExternalGamePriceResponse[] | null = await this.getPriceForGame(game.id);

                if (priceInfo && priceInfo.length > 0) {
                    const price: number = priceInfo[0].price;

                    await this._databaseService.query<ResultSetHeader>(
                        connection,
                        `
                        UPDATE game SET price = ? WHERE id = ?
                        `,
                        price,
                        game.id
                    );
                }
            }

            console.log("Alle prijzen geüpdatet!");
        }
        catch (e: unknown) {
            throw new Error(`Failed to update game prices: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async getGames(): Promise<GameId[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: GameId[] = await this._databaseService.query<GameId[]>(
                connection,
                `
                SELECT id
                FROM game
                `
            );

            return result;
        }
        catch (e: unknown) {
            throw new Error(`Failed to fetch games: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async getPriceForGame(gameId: number): Promise<ExternalGamePriceResponse[] | null> {
        try {
            const response: Response = await fetch(`http://oege.ie.hva.nl:8440/api/productprices/${gameId}`);

            if (!response.ok) {
                throw new Error(`API error (status ${response.status})`);
            }

            const data: ExternalGamePriceResponse[] = await response.json() as ExternalGamePriceResponse[];
            return data;
        }
        catch (error) {
            console.error(`Fout bij ophalen van prijs voor game ${gameId}:`, error);
            return null;
        }
    }
}
