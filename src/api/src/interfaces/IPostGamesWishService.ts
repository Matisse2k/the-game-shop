@Interface
export abstract class IFavoriteGameService {
    public abstract postGameFavorite(gameId: number, userId: number): Promise<void>;
    public abstract deleteGameFavorite(id: number): Promise<void>;
    public abstract getFavoritesByUser(userId: number): Promise<GameFavoriteQueryResult[]>;
}

export interface GameFavoriteQueryResult {
    id: number;
    user_id: number;
    game_id: number;
    favorite: boolean;
    image?: string;
    title?: string;
    description?: string;
}

export interface postGamesFavorite {
    id: number;
    user_id: number;
    game_id: number;
    favorite: boolean;
}
