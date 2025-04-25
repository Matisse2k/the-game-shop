import { GetGameService } from "@web/services/GetGameService"; // Zorg ervoor dat dit goed geconfigureerd is

class HomePageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
        this.loadCarouselImage();  // Laad de carousel-afbeelding
    }

    private async loadCarouselImage(): Promise<void> {
        try {
            // Haal een game-afbeelding op via de service
            const gameImages = await this.gameService.getAllGameImages();
            const firstGameImage = gameImages.images[0];  // Dit is een voorbeeld, pas aan naar je behoefte
            console.log(firstGameImage);

            // Zet de afbeelding in de carousel
            const carouselImageElement = this.shadowRoot?.getElementById("carousel-game-image") as HTMLImageElement;
            if (carouselImageElement) {
                carouselImageElement.src = firstGameImage.image;  // Stel de src van de afbeelding in
            }
        } catch (error) {
            console.error("Error loading game image:", error);
        }
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }
        const style = `
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        header {
            background-color: #083a5d;
            padding: 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .hamburger {
            font-size: 2rem;
            color: white;
            cursor: pointer;
        }

        .auth-buttons {
            display: flex;
            gap: 10px;
        }

        .auth-buttons button {
            padding: 5px 10px;
            cursor: pointer;
        }

        .auth-buttons button:first-child {
            background-color: #1e90ff; 
            border: none;
            color: white;
            border-radius: 5px;
            transition: background-color 0.3s ease;
        }

        .auth-buttons button:first-child:hover {
            background-color: #0d6efd;
        }

        .search-bar {
            display: flex;
            justify-content: center;
            margin: 1rem 0;
        }

        .search-bar input {
            width: 800px;
            padding: 10px;
            border-radius: 20px;
            border: 1px solid #ccc;
        }

        .carousel {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 20px 0;
            position: relative;
        }

        .carousel-image {
            width: 90%;
            height: 300px;
            background-color: #ccc;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 10px;
            font-size: 1.5rem;
            font-weight: bold;
        }

        .arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            font-size: 2rem;
            background: white;
            border-radius: 50%;
            padding: 5px 10px;
            cursor: pointer;
        }

        .arrow.left {
            left: 20px;
        }

        .arrow.right {
            right: 20px;
        }

        .dot-indicator {
            text-align: center;
            margin-top: 10px;
        }

        .dot {
            display: inline-block;
            width: 10px;
            height: 10px;
            margin: 0 3px;
            background-color: #bbb;
            border-radius: 50%;
        }

        .games-section {
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            margin: 2rem;
        }

        .game-card {
            width: 150px;
            text-align: center;
            margin-bottom: 2rem;
        }

        .game-img {
            width: 100%;
            height: 150px;
            background-color: #ccc;
            border-radius: 10px;
            margin-bottom: 10px;
        }

        .game-title {
            font-weight: bold;
        }

        .game-desc {
            color: #666;
            font-size: 0.9rem;
        }

        `

        this.shadowRoot!.innerHTML = `
            <style> ${style}</style>
            <header>
                <div class="hamburger">&#9776;</div>
                <div class="auth-buttons">
                    <button>Sign in</button>
                    <button>Register</button>
                </div>
            </header>

            <div class="search-bar">
                <input type="text" placeholder="Search" />
            </div>

            <div class="carousel">
                <div class="arrow left">&#10094;</div>
                <img id="carousel-game-image" class="carousel-image" src="" alt="Game Image"/>
                <div class="arrow right">&#10095;</div>
            </div>

            <div class="dot-indicator">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
            </div>

            <div class="games-section">
                <div class="game-card">
                    <div class="game-img"></div>
                    <div class="game-title">Staying Alive</div>
                    <div class="game-desc">Short description</div>
                </div>
                <div class="game-card">
                    <div class="game-img"></div>
                    <div class="game-title">Gate 13</div>
                    <div class="game-desc">Short description</div>
                </div>
                <div class="game-card">
                    <div class="game-img"></div>
                    <div class="game-title">Summer Breakout</div>
                    <div class="game-desc">Short description</div>
                </div>
                <div class="game-card">
                    <div class="game-img"></div>
                    <div class="game-title">Fever Dream</div>
                    <div class="game-desc">Short description</div>
                </div>
            </div>
        `;
    }
}

window.customElements.define("home-page", HomePageComponent);
