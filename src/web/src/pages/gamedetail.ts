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
        const style = `
            .container {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                padding: 40px;
                background-color: #f8f9fa;
                box-sizing: border-box;
            }
    
            .card {
                max-width: 800px;
                width: 100%;
                background: white;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                overflow: hidden;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
    
            .card img {
                width: 100%;
                height: auto;
                object-fit: cover;
            }
    
            .card-content {
                padding: 20px;
            }
    
            .card-content h2 {
                margin-top: 0;
                font-size: 2em;
                color: #333;
            }
    
            .card-content p {
                color: #555;
                line-height: 1.6;
            }
    
            @media (max-width: 600px) {
                .card-content {
                    padding: 16px;
                }
    
                .card-content h2 {
                    font-size: 1.5em;
                }
            }
        `;
    
        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="container">
                <div class="card">
                    <img src="${this.game?.image ?? ''}" alt="${this.game?.title ?? 'Game image'}" />
                    <div class="card-content">
                        <h2>${this.game?.title ?? 'Game Titel'}</h2>
                        <p>${this.game?.description ?? 'Geen beschrijving beschikbaar.'}</p>
                    </div>
                </div>
            </div>
        `;
    }
}

window.customElements.define("game-details-page", GameDetailsPageComponent);
