import { GameImage, IGetGameService } from "@api/interfaces/IGetGameService";
import { ProductService } from "@api/services/ProductService";
import { Request, Response } from "express";

export class ProductController {
    private readonly _productService: IGetGameService = new ProductService();

    public async getAllGameImages(_req: Request, res: Response): Promise<void> {
        try {
            const images: GameImage[] = await this._productService.getAllGameImages();

            console.log(images[0]);
            res.json({
                images,
            });
        }
        catch (e) {
            res.status(500).json({
                error: `Failed to fetch game images: ${e}`,
            });
        }
    }

    public async getGameImageById(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            const image: GameImage | undefined = await this._productService.getGameImageById(id);

            if (!image) {
                res.status(404).json({ error: "Game image not found" });
                return;
            }

            res.json({
                image: image,
            });
        }
        catch (e) {
            res.status(500).json({
                error: `Failed to fetch game image: ${e}`,
            });
        }
    }

    public async getAllGames(_req: Request, res: Response): Promise<void> {
        try {
            const games: unknown[] | Error = await this._productService.getAllGameImages();
            if (games instanceof Error) {
                res.status(500).json({ error: games.message });
                return;
            }

            res.json({
                games,
            });
        }
        catch (e) {
            res.status(500).json({
                error: `Failed to fetch games: ${e}`,
            });
        }
    }

    public async getGameById(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid game ID" });
            return;
        }

        try {
            const game: GameImage | undefined = await this._productService.getGameImageById(id);

            if (!game) {
                res.status(404).json({ error: "Game not found" });
                return;
            }

            if (game instanceof Error) {
                res.status(500).json({ error: game.message });
                return;
            }

            res.json({
                game: game,
            });
        }
        catch (e) {
            res.status(500).json({
                error: `Failed to fetch game: ${e}`,
            });
        }
    }
}
