import { IFavoriteGamesService, FavoriteGame } from "@web/interfaces/IWishGamesService";

/**
 * Service for managing favorite games.
 */
export class FavoriteGamesService implements IFavoriteGamesService {
    public async postGameFavorite(gameId: number): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}games/favorite/${gameId}`, {
            method: "POST",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to add game to favorites");
        }
    }

    public async getFavoriteGames(): Promise<FavoriteGame[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/favorite`, {
            method: "GET",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch favorite games");
        }

        return response.json() as Promise<FavoriteGame[]>;
    }

    public async deleteGameFavorite(id: number): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}games/favorite/${id}`, {
            method: "DELETE",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to remove game from favorites");
        }
    }
}
