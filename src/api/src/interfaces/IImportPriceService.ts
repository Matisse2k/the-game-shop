type ExternalGamePriceResponse = {
    price: number;
    productId: string;
    currency: string;
    validUntil: string;
};

type GameId = {
    id: number;
};

@Interface
export abstract class IImportPriceService {
    public abstract updateGamePrice(): Promise<void>;
    public abstract getPriceForGame(gameId: number): Promise<ExternalGamePriceResponse[] | null>;
    public abstract getGames(): Promise<GameId[] | undefined>;
}
