import { ILibraryService } from "@api/interfaces/ILibraryService";
import { LibraryService } from "@api/services/LibraryService";
import { ownedGame } from "@shared/types";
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
}
