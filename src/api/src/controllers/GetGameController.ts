import { IGetGameService } from "@api/interfaces/IGetGameService";
import { GetGameService } from "@api/services/GetGameService";
import { Request, Response } from "express";

export class GetGameController {
    private readonly _getGameService: IGetGameService = new GetGameService();

    public async getAllGameImages(_req: Request, res: Response): Promise<void> {
        try {
            const images = await this._getGameService.getAllGameImages();

            console.log(images[0]);
            res.json({
                images,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch game images: ${e}`,
            });
        }
    }

    public async getGameImageById(req: Request, res: Response): Promise<void> {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            const image = await this._getGameService.getGameImageById(id);

            if (!image) {
                res.status(404).json({ error: "Game image not found" });
                return;
            }

            res.json({
                image: image,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch game image: ${e}`,
            });
        }
    }

    public async getAllGames(_req: Request, res: Response): Promise<void> {
        try {
            const games = await this._getGameService.getAllGames();

            res.json({
                games,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch games: ${e}`,
            });
        }
    }

    public async getGameById(req: Request, res: Response): Promise<void> {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            const game = await this._getGameService.getGameById(id);

            if (!game) {
                res.status(404).json({ error: "Game not found" });
                return;
            }

            res.json({
                game: game,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch game: ${e}`,
            });
        }
    }

    public async getGameByTitle(req: Request, res: Response): Promise<void> {
        const title = req.params.title;

        if (!title) {
            res.status(400).json({ error: "Invalid game title" });
            return;
        }

        try {
            const game = await this._getGameService.getGameByTitle(title);

            if (!game) {
                res.status(404).json({ error: "Game not found" });
                return;
            }

            res.json({
                game: game,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch game: ${e}`,
            });
        }
    }

    public async getGameByGenre(req: Request, res: Response): Promise<void> {
        const genre = req.params.genre;

        if (!genre) {
            res.status(400).json({ error: "Invalid game genre" });
            return;
        }

        try {
            const games = await this._getGameService.getGameByGenre(genre);

            if (games.length === 0) {
                res.status(404).json({ error: "No games found for this genre" });
                return;
            }

            res.json({
                games: games,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch games: ${e}`,
            });
        }
    }

    public async getGameByPrice(req: Request, res: Response): Promise<void> {
        const price = parseFloat(req.params.price);

        if (isNaN(price)) {
            res.status(400).json({ error: "Invalid game price" });
            return;
        }

        try {
            const games = await this._getGameService.getGameByPrice(price);

            if (games.length === 0) {
                res.status(404).json({ error: "No games found for this price" });
                return;
            }

            res.json({
                games: games,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch games: ${e}`,
            });
        }
    }

    public async getGameByDescription(req: Request, res: Response): Promise<void> {
        const description = req.params.description;

        if (!description) {
            res.status(400).json({ error: "Invalid game description" });
            return;
        }

        try {
            const games = await this._getGameService.getGameByDescription(description);

            if (games.length === 0) {
                res.status(404).json({ error: "No games found for this description" });
                return;
            }

            res.json({
                games: games,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch games: ${e}`,
            });
        }
    }

    public async getGameByImage(req: Request, res: Response): Promise<void> {
        const image = req.params.image;

        if (!image) {
            res.status(400).json({ error: "Invalid game image" });
            return;
        }

        try {
            const games = await this._getGameService.getGameByImage(image);

            if (games.length === 0) {
                res.status(404).json({ error: "No games found for this image" });
                return;
            }

            res.json({
                games: games,
            });
        } catch (e) {
            res.status(500).json({
                error: `Failed to fetch games: ${e}`,
            });
        }
    }
}
