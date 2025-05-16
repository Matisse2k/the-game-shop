import { IGetGameService, GameImage, Game } from "@web/interfaces/IGetGameService";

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

        const gameImage: GameImage = await response.json();

        return gameImage;
    }

    public async getAllGames(): Promise<Game[]> {
        const response: Response = await fetch(`${VITE_API_URL}games`, {
            credentials: "include",
        });
        interface GamesResponse {
            games: Game[];
        }
        const data: GamesResponse = await response.json() as GamesResponse;
        return data.games;
    }

    public async getGameById(id: number): Promise<Game> {
        const response: Response = await fetch(`${VITE_API_URL}games/${id}`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Game niet gevonden!");
        }

        interface GameResponse {
            game: Game;
        }
        const responseJson: GameResponse = await response.json() as GameResponse;

        //  PAK UIT 'game'
        console.log(responseJson)
        const game: Game = responseJson.game; // <-- niet responseJson maar responseJson.game!!

        return game;
    }
}
