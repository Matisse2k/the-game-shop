import { Game, ownedGame } from "@shared/types";

@Interface
export abstract class ILibraryService {
    public abstract getOwnedGamesByUser(userId: number | undefined): Promise<ownedGame[] | undefined>;
    public abstract getGameById(id: number): Promise<Game | undefined>;
    // public abstract setGameFavorite(id: number): Promise<string | undefined>;
}
