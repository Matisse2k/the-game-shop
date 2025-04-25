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
        
        return gameImages;
    }

    public async getGameImageById(id: number): Promise<GameImage> {
        const response: Response = await fetch(`${VITE_API_URL}games/images/${id}`, {
            credentials: "include",
        });
        console.log(response)

        const gameImage: GameImage = await response.json();

        return gameImage;
    }
}
