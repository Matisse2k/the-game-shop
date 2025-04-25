import { Game } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class GameDetailPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private game: Game | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        this.loadGame(); // Laad de game op basis van de id in de URL
    }

    private async loadGame(): Promise<void> {
        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const gameId: string | null = urlParams.get("id");  // Haal de game-id uit de URL

        if (gameId) {
            try {
                // Verkrijg de game op basis van de id
                this.game = await this.gameService.getGameById(parseInt(gameId));
                this.renderGame(); // Render de game nadat deze is geladen
            } catch (error) {
                console.error("Error loading game:", error);
            }
        } else {
            console.error("Game ID not found in the URL");
        }
    }

    private render(): void {
        const style: string = `
            .game-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 20px;
            }
            .game-image {
                max-width: 100%;
                height: auto;
                border-radius: 10px;
            }
            .game-details {
                text-align: center;
                margin-top: 20px;
            }
            .game-title {
                font-size: 2em;
                margin-bottom: 10px;
            }
            .game-description {
                font-size: 1.2em;
                margin-bottom: 20px;
            }
        `;

        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="game-container">
                <img id="game-image" class="game-image" src="" alt="Game Image">
                <div class="game-details">
                    <h1 class="game-title"></h1>
                    <p class="game-description"></p>
                    <p class="game-genre"></p>
                    <p class="game-price"></p>
                </div>
            </div>
        `;
    }

    private renderGame(): void {
        if (this.game) {
            const gameImage: HTMLImageElement = this.shadowRoot!.querySelector("#game-image") as HTMLImageElement;
            const gameTitle: HTMLHeadingElement = this.shadowRoot!.querySelector(".game-title") as HTMLHeadingElement;
            const gameDescription: HTMLParagraphElement = this.shadowRoot!.querySelector(".game-description") as HTMLParagraphElement;
            const gameGenre: HTMLParagraphElement = this.shadowRoot!.querySelector(".game-genre") as HTMLParagraphElement;
            const gamePrice: HTMLParagraphElement = this.shadowRoot!.querySelector(".game-price") as HTMLParagraphElement;

            gameImage.src = this.game.image;
            gameTitle.textContent = this.game.title;
            gameDescription.textContent = this.game.description;
            gameGenre.textContent = `Genre: ${this.game.genre}`;
            gamePrice.textContent = `Price: $${this.game.price}`;
        }
    }
}

customElements.define("game-details", GameDetailPageComponent);
