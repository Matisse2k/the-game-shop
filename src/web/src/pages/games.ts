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
        void this.loadGames();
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
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            }
            
            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
            }
            
            .section-title {
                font-size: 1.8rem;
                font-weight: 600;
                margin: 2rem 0 1.5rem;
                color: rgb(255, 255, 255);
                text-align: center;
                position: relative;
                padding-bottom: 0.5rem;
            }
            
            .section-title::after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 60px;
                height: 3px;
                background-color: #ecae20;
            }
            
            .games-section {
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                gap: 25px;
                margin: 2rem 0;
            }
            
            .game-card {
                position: relative;
                width: 100%;
                text-align: center;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
                border-radius: 15px;
                overflow: hidden;
                background-color: white;
                box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                cursor: pointer;
            }
            
            .game-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 25px rgba(55, 62, 152, 0.2);
            }
            
            .game-img {
                width: 100%;
                height: 200px;
                background-color: #f0f0f0;
                background-size: cover;
                background-position: center;
                transition: transform 0.3s ease;
            }
            
            .game-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 200px;
                background: linear-gradient(0deg, rgba(55, 62, 152, 0.8) 0%, rgba(55, 62, 152, 0.4) 100%);
                opacity: 0;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                transition: opacity 0.3s ease;
                gap: 15px;
            }
            
            .game-overlay-title {
                color: white;
                font-size: 1.3rem;
                font-weight: bold;
                text-shadow: 1px 1px 3px rgba(0,0,0,0.6);
                padding: 0 10px;
            }
            
            .buy-button {
                background-color: #ecae20;
                color: #373e98;
                border: none;
                border-radius: 30px;
                padding: 8px 16px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            }
            
            .buy-button:hover {
                background-color: white;
                transform: scale(1.05);
            }
            
            .game-card:hover .game-img {
                transform: scale(1.05);
            }
            
            .game-card:hover .game-overlay {
                opacity: 1;
            }
            
            .game-title {
                padding: 15px;
                font-weight: 600;
                color: #373e98;
                transition: color 0.3s ease;
            }
            
            .game-card:hover .game-title {
                color: #ecae20;
            }
            
            .price-tag {
                position: absolute;
                top: 10px;
                right: 10px;
                background-color: #ecae20;
                color: white;
                padding: 5px 10px;
                border-radius: 20px;
                font-size: 0.8rem;
                font-weight: bold;
                z-index: 5;
                box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            }
            
            .genre-tag {
                position: absolute;
                bottom: 50px;
                left: 10px;
                background-color: rgba(55, 62, 152, 0.8);
                color: white;
                padding: 3px 8px;
                border-radius: 10px;
                font-size: 0.7rem;
                z-index: 5;
            }
            
            @media (max-width: 1200px) {
                .games-section {
                    grid-template-columns: repeat(4, 1fr);
                }
            }
            
            @media (max-width: 992px) {
                .games-section {
                    grid-template-columns: repeat(3, 1fr);
                }
            }
            
            @media (max-width: 768px) {
                .games-section {
                    grid-template-columns: repeat(2, 1fr);
                }
                
                .section-title {
                    font-size: 1.5rem;
                }
            }
            
            @media (max-width: 480px) {
                .games-section {
                    grid-template-columns: repeat(1, 1fr);
                    gap: 15px;
                }
                
                .game-img {
                    height: 180px;
                }
                
                .game-overlay {
                    height: 180px;
                }
                
                .game-overlay-title {
                    font-size: 1.1rem;
                }
            }
        `;

        this.shadowRoot!.innerHTML = `
            <style>${style}</style>
            <div class="container">
                <h2 class="section-title">All Games</h2>
                <div class="games-section" id="games-grid"></div>
            </div>
        `;
    }

    private renderGames(): void {
        const gamesGrid: HTMLElement | null = this.shadowRoot!.getElementById("games-grid");
        if (!gamesGrid || !this.games.length) return;

        gamesGrid.innerHTML = "";

        this.games.forEach((game) => {
            const card: HTMLDivElement = document.createElement("div");
            card.classList.add("game-card");
            card.addEventListener("click", () => this.navigateToGameDetails(game.id));

            // Format price if available
            const priceDisplay: string = game.price ? `$${game.price.toFixed(2)}` : "Free";

            // Create HTML structure
            card.innerHTML = `
                <div class="game-img" style="background-image: url(${game.image})"></div>
                <div class="game-overlay">
                    <div class="game-overlay-title">${game.title}</div>
                    <button class="buy-button">Buy Now</button>
                </div>
                <div class="game-title">${game.title}</div>
                <div class="price-tag">${priceDisplay}</div>
                ${game.genre ? `<div class="genre-tag">${game.genre}</div>` : ''}
            `;

            // Add event listener to prevent event propagation when clicking the button
            const buyButton: HTMLButtonElement | null = card.querySelector(".buy-button");
            if (buyButton) {
                buyButton.addEventListener("click", event => {
                    event.stopPropagation();
                    this.navigateToGameDetails(game.id);
                });
            }

            gamesGrid.appendChild(card);
        });
    }

    private navigateToGameDetails(gameId: string): void {
        window.location.href = `/game-details.html?id=${gameId}`;
    }
}

window.customElements.define("games-page", GamesPageComponent);
