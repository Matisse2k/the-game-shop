/* eslint-disable @typescript-eslint/typedef */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
export type ExternalGameApiResponse = {
    SKU: string;
    Title: string;
    Thumbnail: string;
    DescriptionHtml: string;
};

export class ExternalGameService {
    public async getGames(): Promise<ExternalGameApiResponse[]> {
        try {
            const response = await fetch("https://lucastars.hbo-ict.cloud/api/games/json");
            const data = await response.json();
            return data as ExternalGameApiResponse[];
        }
        catch (error) {
            console.error("Fout bij het ophalen van de game-data:", error);
            return [];
        }
    }
}
