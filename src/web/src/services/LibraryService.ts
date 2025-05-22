import { ownedGameList } from "@shared/types";
import { ILibraryService } from "@web/interfaces/ILibraryService";

export class LibraryService implements ILibraryService {
    public async getGamesByUser(): Promise<ownedGameList | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}usergame`, {
            credentials: "include",
        });

        const gameResult: ownedGameList | undefined = response.json() as unknown as ownedGameList | undefined;

        return gameResult;
    }
}
