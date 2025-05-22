import { CartItemDetail, cartResponse } from "@shared/types";
import { DatabaseService } from "./DatabaseService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { ICartService } from "@api/interfaces/ICartService";

export class CartService implements ICartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async addToCart(user_id: number, game_id: number): Promise<cartResponse> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            let cartId: number | null = null;
            console.log("Adding to cart", user_id, game_id);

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

    public async getCart(user_id: number): Promise<{ success: boolean; items: CartItemDetail[]; total: number }> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const items: CartItemDetail[] = await this._databaseService.query<CartItemDetail[]>(connection, `
            SELECT
                g.id,
                g.title,
                g.image,
                CAST(g.price AS DECIMAL(10,2)) + 0.0 AS price
            FROM carts c
            JOIN cart_items ci ON ci.cart_id = c.id
            JOIN game g       ON ci.game_id = g.id
            WHERE c.user_id = ?
            ORDER BY ci.added_at DESC
        `, [user_id]);

            // Bereken totaal met expliciete number conversie
            const total: number = items.reduce((sum: number, item: CartItemDetail) => {
                const price: number = Number(item.price); // Force naar number
                console.log(`Backend adding: ${sum} + ${price} = ${sum + price}`);
                return sum + price;
            }, 0);

            console.log("Backend final total:", total, typeof total);

            return { success: true, items, total };
        }
        catch (e: unknown) {
            console.error("Failed to fetch cart:", e);
            return { success: false, items: [], total: 0 };
        }
        finally {
            connection.release();
        }
    }

    public async removeFromCart(user_id: number, game_id: number): Promise<cartResponse> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Find the user's cart
            const existingCart: { id: number }[] = await this._databaseService.query<{ id: number }[]>(
                connection,
                "SELECT id FROM carts WHERE user_id = ?",
                user_id
            );

            if (existingCart.length === 0) {
                return { success: false, message: "Cart not found" };
            }

            const cartId: number = existingCart[0].id;

            // Remove the specific game from cart
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                "DELETE FROM cart_items WHERE cart_id = ? AND game_id = ?",
                cartId, game_id
            );

            if (result.affectedRows === 0) {
                return { success: false, message: "Game not found in cart" };
            }

            return { success: true, message: "Game removed from cart" };
        }
        catch (e: unknown) {
            console.error("Failed to remove from cart:", e);
            return { success: false, message: "Failed to remove game from cart" };
        }
        finally {
            connection.release();
        }
    }
}
