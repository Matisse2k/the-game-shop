export abstract class IGetGameService {
    public abstract getAllGameImages(): Promise<GameImage[]>;
    public abstract getGameImageById(id: number): Promise<GameImage>;
    public abstract getAllGames(): Promise<Game[]>;
    public abstract getGameById(id: number): Promise<Game>;
}

export interface GameImage {
    id: number;
    image: string;
    title: string;
    description: string;
    price: number;
    genre: string;
}

export interface Game {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    genre: string;
}

//                 error: `Failed to fetch games: ${e}`,
