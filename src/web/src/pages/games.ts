import { Game } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class GamesPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private games: Game[] = [];

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
        this.loadGames(); // Laad de games
    }

    private async loadGames(): Promise<void> {
        try {
            this.games = await this.gameService.getAllGames();
            this.renderGames();
        }
        catch (error) {
            console.error("Error loading games:", error);
        }
    }

    private render(): void {
        const style: string = `
            .games-container {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                gap: 20px;
                padding: 20px;
            }
            .game-card {
                border: 1px solid #ccc;
                border-radius: 10px;
                overflow: hidden;
                text-align: center;
            }
            .game-card img {
                width: 100%;
                height: auto;
            }
            .game-card h2 {
                font-size: 1.2em;
                margin: 10px 0;
            }
        `;

        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="games-container"></div>
        `;
    }

    private renderGames(): void {
        const gamesContainer: HTMLDivElement = this.shadowRoot!.querySelector(
            ".games-container"
        ) as HTMLDivElement;
        gamesContainer.innerHTML = ""; // Clear previous content

        this.games.forEach((game: Game) => {
            const gameCard: HTMLDivElement = document.createElement("div");
            gameCard.classList.add("game-card");
            gameCard.innerHTML = `
                <img src="${game.image}" alt="${game.title}" />
                <h2>${game.title}</h2>
            `;
            gameCard.addEventListener("click", () => this.handleGameClick(game));
            gamesContainer.appendChild(gameCard);
        });
    }

    private handleGameClick(game: Game): void {
        sessionStorage.setItem("selectedGame", JSON.stringify(game));
        window.location.href = "/gamedetail.html"; // Redirect to game detail page
    }
}
window.customElements.define("games-page", GamesPageComponent);
