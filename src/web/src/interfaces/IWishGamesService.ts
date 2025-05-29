export abstract class IWishlistGamesService {
    public abstract postGameFavorite(id: number): Promise<void>;
    public abstract deleteGameFavorite(id: number): Promise<void>;
    public abstract getGameFavorites(): Promise<GameFavoriteQueryResult[]>;
}

export interface GameFavoriteQueryResult {
    id: number;
    user_id: number;
    game_id: number;
    favorite: boolean;
}
