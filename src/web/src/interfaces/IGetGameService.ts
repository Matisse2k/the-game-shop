export abstract class IGetGameService {
    public abstract getAllGameImages(): Promise<GameImage[]>;
    public abstract getGameImageById(id: number): Promise<GameImage>;
}

export interface GameImage {
    id: number;
    image: string;
    title: string;
}
