import { GameImage } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class GamesPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private gameImages: GameImage[] = [];

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        this.loadAllGames(); // Haal alle games op en toon ze
    }

    private async loadAllGames(): Promise<void> {
        try {
            const allImages = await this.gameService.getAllGameImages();
            this.gameImages = allImages;
            this.displayGames();
        } catch (error) {
            console.error("Error loading game images:", error);
        }
    }

    private displayGames(): void {
        const container = this.shadowRoot?.querySelector(".games-section");
        if (!container) return;

        this.gameImages.forEach((game) => {
            const gameCard = document.createElement("div");
            gameCard.classList.add("game-card");

            gameCard.innerHTML = `
                <img class="game-img" src="${game.image}" alt="Game image" />
                <div class="game-title">${game.title}</div>
            `;

            gameCard.addEventListener("click", () => {
                // Opslaan in sessionStorage
                sessionStorage.setItem("selectedGame", JSON.stringify(game));

                // Navigeren naar de detailpagina
                window.location.href = "/game-details.html";
            });

            container.appendChild(gameCard);
        });
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const style = `
            .games-section {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                justify-content: center;
                padding: 2rem;
            }

            .game-card {
                width: 200px;
                background: #f0f0f0;
                border-radius: 10px;
                padding: 10px;
                text-align: center;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                transition: transform 0.2s;
            }

            .game-card:hover {
                transform: scale(1.03);
            }

            .game-img {
                width: 100%;
                height: 150px;
                object-fit: cover;
                border-radius: 8px;
                margin-bottom: 10px;
            }

            .game-title {
                font-weight: bold;
                font-size: 1.1rem;
                margin-bottom: 5px;
            }

            .game-desc {
                font-size: 0.9rem;
                color: #666;
            }
        `;

        this.shadowRoot.innerHTML = `
            <style>${style}</style>
            <div class="games-section"></div>
        `;
    }
}

window.customElements.define("games-page", GamesPageComponent);
