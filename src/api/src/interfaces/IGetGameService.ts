@Interface
export abstract class IGetGameService {
    public abstract getAllGameImages(): Promise<GameImage[]>;
    public abstract getGameImageById(id: number): Promise<GameImage | undefined>;
}

export interface GameImage {
    id: number;
    image: string; 
    title: string;
    description: string;
    price: number;
    genre: string;
}

