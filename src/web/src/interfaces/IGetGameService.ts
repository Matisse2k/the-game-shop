export abstract class IGetGameService {
    public abstract getAllGameImages(): Promise<GameImage[]>;
    public abstract getGameImageById(id: number): Promise<GameImage>;
}

export interface GameImage {
    id: number;
    image: string;
    title: string;
}

export interface Game {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    genre: string;
}
