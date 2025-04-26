import { Game } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class GameDetailsPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private game: Game | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.loadGame();
    }

    private getGameIdFromUrl(): number | null {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");
        return id ? parseInt(id, 10) : null;
    }

    private async loadGame(): Promise<void> {
        const gameId = this.getGameIdFromUrl();
        console.log("Game geovnden game ID:", gameId);
        if (!gameId) {
            console.error("No game ID provided in URL.");
            this.renderError("Geen game ID gevonden.");
            return;
        }

        try {
            this.game = await this.gameService.getGameById(gameId);
            this.render();
        } catch (error) {
            console.error("Error loading game:", error);
            this.renderError("Fout bij laden van het spel.");
        }
    }

    private render(): void {
        if (!this.game) return;

        const style: string = `
            .game-details {
                padding: 20px;
            }
            .game-details img {
                width: 100%;
                max-width: 500px;
                height: auto;
                display: block;
                margin: 0 auto;
                border-radius: 10px;
            }
            .game-details h1 {
                text-align: center;
                margin-top: 20px;
            }
            .game-details p {
                text-align: center;
                font-size: 1.2em;
            }
        `;

        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="game-details">
                <img src="${this.game.image}" alt="${this.game.title}" />
                <h1>${this.game.title}</h1>
                <p>${this.game.description ?? "Geen beschrijving beschikbaar."}</p>
            </div>
        `;
    }

    private renderError(message: string): void {
        this.shadowRoot!.innerHTML = `<p>${message}</p>`;
    }
}

window.customElements.define("game-details-page", GameDetailsPageComponent);
