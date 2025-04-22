export type ExternalGameApiResponse = {
    SKU: string;
    Title: string;
    Thumbnail: string;
    DescriptionHtml: string;
};

export class ExternalGameService {
    public async getGames(): Promise<ExternalGameApiResponse[]> {
        const response: Response = await fetch("https://lucastars.hbo-ict.cloud/api/games/json");
        const data: ExternalGameApiResponse[] = await response.json() as ExternalGameApiResponse[];

        return data;
    }
}
