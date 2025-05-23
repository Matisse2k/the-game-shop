import { ILibraryService } from "@api/interfaces/ILibraryService";
import { LibraryService } from "@api/services/LibraryService";
import { Game, ownedGame } from "@shared/types";
import { Request, Response } from "express";
export class LibraryController {
    private readonly _LibraryService: ILibraryService = new LibraryService();

    public async getOwnedGamesByUser(req: Request, res: Response): Promise<boolean | undefined> {
        const games: ownedGame[] | undefined = await this._LibraryService.getOwnedGamesByUser(
            req.userId
        );

        if (!games) {
            return false;
        }
        res.json({
            games,
        });
        return true;
    }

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
}
