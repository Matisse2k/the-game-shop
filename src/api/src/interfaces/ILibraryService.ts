import { Game, ownedGame } from "@shared/types";

@Interface
export abstract class ILibraryService {
    public abstract getOwnedGamesByUser(userId: number | undefined): Promise<ownedGame[] | undefined>;
    public abstract getFavoritedGamesByUser(userId: number | undefined): Promise<ownedGame[] | undefined>;
    public abstract getGameById(id: number): Promise<Game | undefined>;
    public abstract addGameFavorite(id: number, user_id: number): Promise<boolean | undefined>;
    public abstract deleteGameFavorite(id: number, user_id: number): Promise<boolean | undefined>;
}
