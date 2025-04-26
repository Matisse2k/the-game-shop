import { IGetGameService, GameImage } from "@web/interfaces/IGetGameService";

/**
 * Service for fetching game images from the backend API.
 */
export class GetGameService implements IGetGameService {
    public async getAllGameImages(): Promise<GameImage[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/images`, {
            credentials: "include",
        });
        const gameImages: GameImage[] = await response.json();

        return gameImages.images;
    }

    public async getGameImageById(id: number): Promise<GameImage> {
        const response: Response = await fetch(`${VITE_API_URL}games/images/${id}`, {
            credentials: "include",
        });
        console.log(response);

        const gameImage: GameImage = await response.json();

        return gameImage;
    }

    public async getAllGames(): Promise<Game[]> {
        const response: Response = await fetch(`${VITE_API_URL}games`, {
            credentials: "include",
        });
        const data = await response.json();
        return data.games;
    }

    public async getGameById(id: number): Promise<Game> {
        const response: Response = await fetch(`${VITE_API_URL}games/${id}`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Game niet gevonden!");
        }

        const responseJson = await response.json();

        // 🔥 PAK UIT 'game'
        const game: Game = responseJson.game; // <-- niet responseJson maar responseJson.game!!

        return game;
    }

    public async getGameByTitle(title: string): Promise<Game> {
        const response: Response = await fetch(`${VITE_API_URL}games/title/${title}`, {
            credentials: "include",
        });
        const game: Game = await response.json();

        return game;
    }

    public async getGameByGenre(genre: string): Promise<Game[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/genre/${genre}`, {
            credentials: "include",
        });
        const games: Game[] = await response.json();

        return games;
    }

    public async getGameByPrice(price: number): Promise<Game[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/price/${price}`, {
            credentials: "include",
        });
        const games: Game[] = await response.json();

        return games;
    }

    public async getGameByDescription(description: string): Promise<Game[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/description/${description}`, {
            credentials: "include",
        });
        const games: Game[] = await response.json();

        return games;
    }

    public async getGameByImage(image: string): Promise<Game[]> {
        const response: Response = await fetch(`${VITE_API_URL}games/image/${image}`, {
            credentials: "include",
        });
        const games: Game[] = await response.json();

        return games;
    }
}
