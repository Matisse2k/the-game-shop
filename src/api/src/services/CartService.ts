import { cartResponse } from "@shared/types";
import { DatabaseService } from "./DatabaseService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { ICartService } from "@api/interfaces/ICartService";

export class CartService implements ICartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async addToCart(user_id: number, game_id: number): Promise<cartResponse> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                    `
                    INSERT INTO cart (user_id, game_id)
                    VALUES (?, ?)
                    `,
                    user_id,
                    game_id
            );

            return result.affectedRows > 0 ? { success: true } : { success: false };
        }
        catch (e: unknown) {
            throw new Error(`Failed to add to cart: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
