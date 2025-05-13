import { IFavoriteGamesService, GameFavoriteQueryResult } from "@web/interfaces/IFavoriteGamesService";

/**
 * Service for managing favorite games.
 */
export class FavoriteGamesService implements IFavoriteGamesService {
    public async postGameFavorite(id: number): Promise<void> {
        const response: Response = await fetch(`${import.meta.env.VITE_API_URL}games/favorites/${id}`, {
            method: "POST",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to add game to favorites");
        }
    }

    public async deleteGameFavorite(id: number): Promise<void> {
        const response: Response = await fetch(`${import.meta.env.VITE_API_URL}games/favorites/${id}`, {
            method: "DELETE",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to remove game from favorites");
        }
    }
}
