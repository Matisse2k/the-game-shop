import { GetGameService } from "@web/services/GetGameService";

// Define the Game interface locally since it's not exported from GetGameService
interface Game {
    id: string;
    title: string;
    image: string;
    description: string;
    price: number;
    genre: string;
    // Add other properties as needed
}

class GamesPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private games: Game[] = [];

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
        void this.loadGames(); // Laad de games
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
            * {
                box-sizing: border-box;
            }
    
            .games-container {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                gap: 30px;
                padding: 40px;
                background-color: #f4f4f4;
            }
    
            .game-card {
                background: white;
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 6px 20px rgba(0,0,0,0.08);
                transition: transform 0.2s ease, box-shadow 0.2s ease;
                cursor: pointer;
                display: flex;
                flex-direction: column;
            }
    
            .game-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 12px 30px rgba(0,0,0,0.12);
            }
    
            .game-card img {
                width: 100%;
                height: 180px;
                object-fit: cover;
            }
    
            .game-card h2 {
                font-size: 1.1em;
                margin: 16px;
                color: #333;
                flex-grow: 1;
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

    private handleGameClick(games: Game): void {
        console.log("Selected game:", games.id);
        window.location.href = `/game-details.html?id=${games.id}`;
    }
}
window.customElements.define("games-page", GamesPageComponent);
