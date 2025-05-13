import { cartResponse } from "@shared/types";
import { DatabaseService } from "./DatabaseService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { ICartService } from "@api/interfaces/ICartService";

export class CartService implements ICartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async addToCart(user_id: number, game_id: number): Promise<cartResponse> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            let cartId: number | null = null;

            // Check if a cart already exists for the user
            const existingCart: { id: number }[] = await this._databaseService.query<{ id: number }[]>(
                connection,
                `
                SELECT id FROM carts WHERE user_id = ?
                `,
                user_id
            );

            if (existingCart.length > 0) {
                cartId = existingCart[0].id;
            }
            else {
                // Create a new cart for the user
                const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                    connection,
                    `
                    INSERT INTO carts (user_id) VALUES (?)
                    `,
                    user_id
                );
                cartId = result.insertId;
            }
            // Check if the game is already in the cart
            const existingCartItem: { id: number }[] = await this._databaseService.query<{ id: number }[]>(
                connection,
                `
                SELECT id FROM cart_items WHERE cart_id = ? AND game_id = ?
                `,
                cartId, game_id
            );

            if (existingCartItem.length > 0) {
                return { success: false, message: "Game is already in the cart" };
            }

            // Add the game to the cart
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO cart_items (cart_id, game_id) VALUES (?, ?)
                `,
                cartId, game_id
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
