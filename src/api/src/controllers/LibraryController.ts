import { ILibraryService } from "@api/interfaces/ILibraryService";
import { LibraryService } from "@api/services/LibraryService";
import { Game, ownedGame } from "@shared/types";
import { Request, Response } from "express";
export class LibraryController {
    private readonly _LibraryService: ILibraryService = new LibraryService();

    /**
     * Gets all games based on user.
     *
     * @param req - request object with the userId set.
     * @param res - response object.
     * @returns A boolean (true or false) depending on whether it's successful.
     */
    public async getOwnedGamesByUser(req: Request, res: Response): Promise<boolean | undefined> {
        if (!req.userId) {
            res.status(400).json({ error: "Invalid user ID" });
            return false;
        }

        const games: ownedGame[] | undefined = await this._LibraryService.getOwnedGamesByUser(
            req.userId
        );

        if (!games) {
            res.status(404).json({ error: "Games not found" });
            return false;
        }

        if (games instanceof Error) {
            res.status(500).json({ error: games.message });
            return false;
        }

        res.json({
            games,
        });

        return true;
    }

    /**
     * Gets all favorited games based on user.
     *
     * @param req - request object with the userId set.
     * @param res - response object.
     * @returns A boolean (true or false) depending on whether it's successful.
     */
    public async getFavoritedGamesByUser(req: Request, res: Response): Promise<boolean | undefined> {
        if (!req.userId) {
            res.status(400).json({ error: "Invalid user ID" });
            return false;
        }

        const games: ownedGame[] | undefined = await this._LibraryService.getFavoritedGamesByUser(
            req.userId
        );

        if (!games) {
            res.status(404).json({ error: "Games not found" });
            return false;
        }

        if (games instanceof Error) {
            res.status(500).json({ error: games.message });
            return false;
        }

        res.json({
            games,
        });

        return true;
    }

    /**
     * Gets game based on game id.
     *
     * @param req - request object. Game id is in the request parameter.
     * @param res - response object.
     * @returns A boolean (true or false) depending on whether it's successful.
     */
    public async getGameById(req: Request, res: Response): Promise<boolean | undefined> {
        const id: number = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return false;
        }
        const game: Game | undefined = await this._LibraryService.getGameById(id);

        if (!game) {
            res.status(404).json({ error: "Game not found" });
            return false;
        }

        if (game instanceof Error) {
            res.status(500).json({ error: game.message });
            return false;
        }

        res.json({
            game: game,
        });

        return true;
    }

    /**
     * Adds a game to the user's list of favorites.
     *
     * @param req - Express request object, with the game ID in the route parameters and userId set.
     * @param res - Express response object.
     * @returns A boolean (true or false) depending on whether it's successful.
     */
    public async addGameFavorite(req: Request, res: Response): Promise<boolean | undefined> {
        const game_id: number = parseInt(req.params.id);
        const user_id: number | undefined = req.userId;

        if (!user_id) {
            res.status(400).json({ error: "Invalid user ID" });
            return false;
        }

        if (isNaN(game_id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return false;
        }

        const addedGame: boolean | undefined = await this._LibraryService.addGameFavorite(game_id, user_id);

        if (!addedGame) {
            res.status(404).json({ error: "Adding game to favorites failed" });
            return false;
        }

        return true;
    }

    /**
     * Removes a game to the user's list of favorites.
     *
     * @param req - Express request object, with the game ID in the route parameters and userId set.
     * @param res - Express response object.
     * @returns A boolean (true or false) depending on whether it's successful.
     */
    public async removeGameFavorite(req: Request, res: Response): Promise<boolean | undefined> {
        const game_id: number = parseInt(req.params.id);
        const user_id: number | undefined = req.userId;

        if (!user_id) {
            res.status(400).json({ error: "Invalid user ID" });
            return false;
        }

        if (isNaN(game_id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return false;
        }

        const addedGame: boolean | undefined = await this._LibraryService.deleteGameFavorite(game_id, user_id);

        if (!addedGame) {
            res.status(404).json({ error: "Removing game to favorites failed" });
            return false;
        }

        return true;
    }
}
