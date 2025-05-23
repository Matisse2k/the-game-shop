import { CartItemDetail, cartResponse } from "@shared/types";
import { DatabaseService } from "./DatabaseService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { ICartService } from "@api/interfaces/ICartService";

/**
 * Backend service for managing shopping cart operations with database persistence.
 * Handles cart creation, item management, and total calculation with proper
 * error handling and transaction management.
 *
 * Database schema dependencies:
 * - `carts` table: stores user cart records
 * - `cart_items` table: stores individual items in carts
 * - `game` table: stores game information including prices
 *
 * @implements {ICartService}
 */
export class CartService implements ICartService {
    /** Database service for executing SQL queries and managing connections */
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Adds a game to a user's shopping cart. Creates a new cart if none exists.
     * Prevents duplicate items from being added to the same cart.
     *
     * @param user_id - The unique identifier of the user
     * @param game_id - The unique identifier of the game to add
     * @returns Promise resolving to operation result with success status and optional error message
     *
     * @throws {Error} When database operations fail
     *
     * @example
     * ```typescript
     * const cartService = new CartService();
     * const result = await cartService.addToCart(1, 123);
     * if (result.success) {
     *   console.log("Game added to cart");
     * } else {
     *   console.log("Error:", result.message);
     * }
     * ```
     */
    public async addToCart(user_id: number, game_id: number): Promise<cartResponse> {
        /** Database connection for this operation */
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            /** ID of the user's cart, will be created if it doesn't exist */
            let cartId: number | null = null;
            console.log("Adding to cart", user_id, game_id);

            // Check if a cart already exists for the user
            /** Existing cart record for the user */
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
                /** Result of cart creation query */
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
            /** Existing cart item record to prevent duplicates */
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
            /** Result of adding item to cart */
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

    /**
     * Retrieves all items in a user's cart with game details and calculates the total price.
     * Returns items sorted by most recently added first.
     *
     * @param user_id - The unique identifier of the user
     * @returns Promise resolving to cart data with items array, total price, and success status
     *
     * @example
     * ```typescript
     * const cartService = new CartService();
     * const cart = await cartService.getCart(1);
     * if (cart.success) {
     *   console.log(`Found ${cart.items.length} items, total: €${cart.total}`);
     *   cart.items.forEach(item => {
     *     console.log(`${item.title}: €${item.price}`);
     *   });
     * }
     * ```
     */
    public async getCart(user_id: number): Promise<{ success: boolean; items: CartItemDetail[]; total: number }> {
        /** Database connection for this operation */
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            /** Cart items with game details fetched from database */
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

            // Calculate total with explicit number conversion
            /** Total price of all items in the cart */
            const total: number = items.reduce((sum: number, item: CartItemDetail) => {
                /** Current item price converted to number */
                const price: number = Number(item.price);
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

    /**
     * Removes a specific game from a user's shopping cart.
     * Validates that both the cart and the item exist before removal.
     *
     * @param user_id - The unique identifier of the user
     * @param game_id - The unique identifier of the game to remove
     * @returns Promise resolving to operation result with success status and descriptive message
     *
     * @example
     * ```typescript
     * const cartService = new CartService();
     * const result = await cartService.removeFromCart(1, 123);
     * if (result.success) {
     *   console.log("Game removed:", result.message);
     * } else {
     *   console.error("Removal failed:", result.message);
     * }
     * ```
     */
    public async removeFromCart(user_id: number, game_id: number): Promise<cartResponse> {
        /** Database connection for this operation */
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Find the user's cart
            /** Existing cart record for the user */
            const existingCart: { id: number }[] = await this._databaseService.query<{ id: number }[]>(
                connection,
                "SELECT id FROM carts WHERE user_id = ?",
                user_id
            );

            if (existingCart.length === 0) {
                return { success: false, message: "Cart not found" };
            }

            /** ID of the user's cart */
            const cartId: number = existingCart[0].id;

            // Remove the specific game from cart
            /** Result of the delete operation */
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
