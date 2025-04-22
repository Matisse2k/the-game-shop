import { ExternalGameService } from "@api/services/ExternalGameService";

class Importer {
    private readonly _externalGameService: ExternalGameService = new ExternalGameService();

    public async import(): Promise<void> {
        console.log(await this._externalGameService.getGames());
    }
}

const importer: Importer = new Importer();
importer.import();
