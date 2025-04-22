import { config } from "dotenv";
import { ExternalGameApiResponse, ExternalGameService } from "@api/services/ExternalGameService";
import { DatabaseService } from "./services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

class Importer {
    private readonly _externalGameService: ExternalGameService = new ExternalGameService();
    private readonly _databaseService: DatabaseService = new DatabaseService();
    
    public async import(): Promise<void> {
        const games: ExternalGameApiResponse[] = await this._externalGameService.getGames();

        await this.insertGames(games);
    }

    public async insertGames(games: ExternalGameApiResponse[]): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            games.forEach(async game => {
                await this._databaseService.query(
                    connection,
                    `
                    INSERT INTO game (title, description, image)
                    VALUES (?, ?, ?)
                    `,
                    game.Title,
                    game.DescriptionHtml,
                    game.Thumbnail
                );
            });

            console.log("Alle games geimporteerd!");
        }
        catch (e: unknown) {
            throw new Error(`Failed to create session: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}

// Load the .env files
config();
config({ path: ".env.local", override: true });

const importer: Importer = new Importer();
importer.import();
