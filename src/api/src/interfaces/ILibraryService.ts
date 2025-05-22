@Interface
export abstract class ILibraryService {
    public abstract getGamesByUser(userId: number): Promise<string | undefined>;
    public abstract setGameFavorite(id: number): Promise<string | undefined>;
}
