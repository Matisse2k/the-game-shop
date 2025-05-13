import { IPostGameFavoriteService } from "@api/interfaces/IPostGamesFavoriteService";
import { FavoriteGameService } from "@api/services/FavoriteGameService";
import { Request, Response } from "express";
import { ParsedQs } from "qs";

export class FavoriteGameController {
    // De methoden voor toevoegen en verwijderen van favorieten worden hieronder geïmplementeerd

    private readonly _favoriteGameService: IPostGameFavoriteService = new FavoriteGameService();

    // Methode om een game toe te voegen aan de favorieten
    public async addFavorite(req: Request<{ id: string; }, any, any, ParsedQs, Record<string, any>>, res: Response<any, Record<string, any>, number>): Promise<void> {
        const id: number = parseInt(req.params.id);

        // Controleer of het game ID geldig is
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            // Voeg de game toe aan de favorieten via de service
            await this._favoriteGameService.addFavorite(id);
            res.status(200).json({ message: "Game added to favorites successfully" });
        }
        catch (e) {
            res.status(500).json({ error: `Failed to add game to favorites: ${e}` });
        }
    }

    // Methode om een game uit de favorieten te verwijderen
    public async deleteFavorite(req: Request<{ id: string; }, any, any, ParsedQs, Record<string, any>>, res: Response<any, Record<string, any>, number>): Promise<void> {
        const id: number = parseInt(req.params.id);

        // Controleer of het game ID geldig is
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            // Verwijder de game uit de favorieten via de service
            await this._favoriteGameService.deleteFavorite(id);
            res.status(200).json({ message: "Game removed from favorites successfully" });
        }
        catch (e) {
            res.status(500).json({ error: `Failed to remove game from favorites: ${e}` });
        }
    }

    // Deze methode wordt gebruikt voor het toevoegen van een game als favoriet via een andere service
    public async postGameFavorite(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        // Controleer of het game ID geldig is
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            // Voeg de game toe als favoriet via de service
            await this._favoriteGameService.postGameFavorite(id);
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
