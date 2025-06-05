import { IWishlistGamesService, GameFavoriteQueryResult } from "@web/interfaces/IWishGamesService";

/**
 * Interface representing an item in the wishlist
 */

/**
 * Service for managing favorite games.
 */
export class FavoriteGamesService implements IWishlistGamesService {
    public async postGameFavorite(gameId: number): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}games/wishlist/${gameId}`, {
            method: "POST",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to add game to favorites");
        }
    }

    public async getFavoriteGames(): Promise<GameFavoriteQueryResult[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/wishlist`, {
            method: "GET",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch favorite games");
        }

        return response.json() as Promise<GameFavoriteQueryResult[]>;
    }

    public async deleteGameFavorite(id: number): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}games/wishlist/${id}`, {
            method: "DELETE",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to remove game from favorites");
        }
    }
}
