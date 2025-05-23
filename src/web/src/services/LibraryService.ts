import { Game, ownedGameList } from "@shared/types";
import { ILibraryService } from "@web/interfaces/ILibraryService";

export class LibraryService implements ILibraryService {
    public async getGamesByUser(): Promise<ownedGameList | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}usergame`, {
            credentials: "include",
        });

        const gameResult: ownedGameList | undefined = response.json() as unknown as ownedGameList | undefined;

        return gameResult;
    }

    public async getGameById(id: number): Promise<Game | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}game/${id}`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Game niet gevonden!");
            return undefined;
        }

        interface GameResponse {
            game: Game;
        }
        const responseJson: GameResponse = await response.json() as GameResponse;

        const game: Game = responseJson.game;

        return game;
    }
}
