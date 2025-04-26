import { Game } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class GameDetailsPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private game: Game | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.loadGame();
    }

    private getGameIdFromUrl(): number | null {
        const params: URLSearchParams = new URLSearchParams(window.location.search);
        const id: string | null = params.get("id");
        return id ? parseInt(id, 10) : null;
    }

    private async loadGame(): Promise<void> {
        const gameId: number | null = this.getGameIdFromUrl();
        console.log("Game geovnden game ID:", gameId);
        if (!gameId) {
            console.error("No game ID provided in URL.");
            this.renderError("Geen game ID gevonden.");
            return;
        }

        try {
            this.game = await this.gameService.getGameById(gameId);
            this.render();
        }
        catch (error) {
            console.error("Error loading game:", error);
            this.renderError("Fout bij laden van het spel.");
        }
    }

    private renderError(message: string): void {
        const style: string = `
            .container {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                padding: 40px;
                background-color: #f8f9fa;
                box-sizing: border-box;
            }
            
            .error-card {
                max-width: 600px;
                width: 100%;
                background: white;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                padding: 20px;
                text-align: center;
            }
            
            .error-message {
                color: #ff3860;
                font-size: 18px;
            }
        `;

        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="container">
                <div class="error-card">
                    <h2>Error</h2>
                    <p class="error-message">${message}</p>
                </div>
            </div>
        `;
    }

    private render(): void {
        const style: string = `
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
                max-width: 600px;
                width: 100%;
                background: white;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                overflow: hidden;
                display: flex;
                flex-direction: column;
            }
    
            .card img {
                width: 100%;
                height: 250px;
                object-fit: cover;
            }
    
            .card-content {
                padding: 20px;
                max-height: 300px;
                overflow-y: auto;
            }
    
            .card-content h2 {
                margin-top: 0;
                font-size: 1.8em;
                color: #333;
            }
    
            .card-content p {
                color: #555;
                line-height: 1.5;
                font-size: 1em;
                overflow-wrap: break-word;
            }
    
            .card-content::-webkit-scrollbar {
                width: 6px;
            }
            
            .card-content::-webkit-scrollbar-thumb {
                background-color: #ccc;
                border-radius: 3px;
            }
    
            @media (max-width: 600px) {
                .card {
                    max-width: 90%;
                }
    
                .card img {
                    height: 200px;
                }
    
                .card-content {
                    padding: 16px;
                    max-height: 250px;
                }
            }
        `;

        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="container">
                <div class="card">
                    <img src="${this.game?.image ?? ""}" alt="${this.game?.title ?? "Game image"}" />
                    <div class="card-content">
                        <h2>${this.game?.title ?? "Game Titel"}</h2>
                        <p>${this.game?.description ?? "Geen beschrijving beschikbaar."}</p>
                    </div>
                </div>
            </div>
        `;
    }
}
window.customElements.define("game-details-page", GameDetailsPageComponent);
