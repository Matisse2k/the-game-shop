import { GameFavoriteQueryResult } from "@api/interfaces/IPostGamesWishService";
import { FavoriteGameService } from "@api/services/WishGameService";
import { Request, Response } from "express";

export class FavoriteGameController {
    // De methoden voor toevoegen en verwijderen van favorieten worden hieronder geïmplementeerd

    private readonly _favoriteGameService = new FavoriteGameService();

    // Methode om een game toe te voegen aan de favorieten
    public async addFavorite(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);
        const userId: number | undefined = req.userId;
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        if (userId === undefined) {
            res.status(401).json({ error: "User not authenticated" });
            return;
        }

        try {
            await this._favoriteGameService.postGameFavorite(id, userId);
            res.status(200).json({ message: "Game added to favorites successfully" });
        }
        catch (e) {
            res.status(500).json({ error: `Failed to add game to favorites: ${e}` });
        }
    }

    public async getFavoriteGames(req: Request, res: Response): Promise<void> {
        const userId: number | undefined = req.userId;

        if (userId === undefined) {
            res.status(401).json({ error: "User not authenticated" });
            return;
        }
        try {
            // Verander deze regel:
            const favoriteGames: GameFavoriteQueryResult[] = await this._favoriteGameService.getFavoritesByUser(userId);
            console.log(favoriteGames);
            res.status(200).json(favoriteGames);
        }
        catch (e) {
            res.status(500).json({ error: `Failed to retrieve favorite games: ${e}` });
        }
    }

    // Methode om een game uit de favorieten te verwijderen
    public async deleteFavorite(req: Request<{ id: string }>, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        // Controleer of het game ID geldig is
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            // Verwijder de game uit de favorieten via de service
            await this._favoriteGameService.deleteGameFavorite(id);
            res.status(200).json({ message: `Game removed from favorites successfully ${id}` });
        }
        catch (e) {
            res.status(500).json({ error: `Failed to remove game from favorites: ${e}` });
        }
    }

    // Deze methode wordt gebruikt voor het toevoegen van een game als favoriet via een andere service
    public async postGameFavorite(req: Request, res: Response): Promise<void> {
        const userId: number | undefined = req.userId;
        if (userId === undefined) {
            res.status(401).json({ error: "User not authenticated" });
            return;
        }
        const id: number = parseInt(req.params.id);

        // Controleer of het game ID geldig is
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            // Voeg de game toe als favoriet via de service
            await this._favoriteGameService.postGameFavorite(id, userId);
            res.status(200).json({ message: "Game favorite added successfully" });
        }
        catch (e) {
            res.status(500).json({ error: `Failed to add game favorite: ${e}` });
        }
    }

    // Deze methode wordt gebruikt voor het verwijderen van een game als favoriet via een andere service
    public async deleteGameFavorite(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        // Controleer of het game ID geldig is
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            // Verwijder de game als favoriet via de service
            await this._favoriteGameService.deleteGameFavorite(id);
            res.status(200).json({ message: "Game favorite deleted successfully" });
        }
        catch (e) {
            res.status(500).json({ error: `Failed to delete game favorite: ${e}` });
        }
    }
}
