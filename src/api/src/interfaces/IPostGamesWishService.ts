@Interface
export abstract class IPostGameFavoriteService {
    public abstract postGameFavorite(id: number): Promise<void>;
    public abstract deleteGameFavorite(id: number): Promise<void>;
    public abstract getGameFavorites(): Promise<postGamesFavorite[]>;
}

export interface postGamesFavorite {
    id: number;
    user_id: number;
    game_id: number;
    favorite: boolean;
}
