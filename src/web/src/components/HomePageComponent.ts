import { GameImage } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class HomePageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private gameImages: GameImage[] = [];
    private carouselImages: GameImage[] = [];
    private currentIndex: number = 0;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        this.loadImages();
    }

    private getRandomGames(allGames: GameImage[], amount: number): GameImage[] {
        const shuffled = [...allGames].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, amount);
    }

    private async loadImages(): Promise<void> {
        try {
            const allImages = await this.gameService.getAllGameImages();
            this.previewGames(allImages);
            this.loadCarouselImages(allImages);
        } catch (error) {
            console.error("Error loading game images:", error);
        }
    }

    private loadCarouselImages(images: GameImage[]): void {
        this.carouselImages = this.getRandomGames(images, 5);
        this.currentIndex = 0;
        this.updateCarouselImage();

        this.shadowRoot?.querySelector(".arrow.left")?.addEventListener("click", () => this.previousImage());
        this.shadowRoot?.querySelector(".arrow.right")?.addEventListener("click", () => this.nextImage());
    }

    private updateCarouselImage(): void {
        const carouselImageElement = this.shadowRoot?.getElementById("carousel-game-image") as HTMLImageElement;
        const container = carouselImageElement?.parentElement;

        if (!carouselImageElement || !this.carouselImages.length || !container) return;

        let overlay = container.querySelector(".carousel-overlay") as HTMLDivElement;
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.classList.add("carousel-overlay");
            const title = document.createElement("div");
            title.classList.add("carousel-title");
            overlay.appendChild(title);
            container.appendChild(overlay);
        }

        const overlayTitle = overlay.querySelector(".carousel-title") as HTMLDivElement;

        carouselImageElement.classList.add("fade-out");

        setTimeout(() => {
            carouselImageElement.src = this.carouselImages[this.currentIndex].image;
            overlayTitle.textContent = this.carouselImages[this.currentIndex].title;
            carouselImageElement.classList.remove("fade-out");
        }, 300);
    }

    private previewGames(images: GameImage[]): void {
        this.gameImages = this.getRandomGames(images, 4);
        this.updatePreviewImages();
    }

    private updatePreviewImages(): void {
        const container = this.shadowRoot?.getElementById("game-preview");
        if (!container || !this.gameImages) return;

        container.innerHTML = "";

        this.gameImages.forEach((game) => {
            const card = document.createElement("div");
            card.classList.add("game-card");

            const imgDiv = document.createElement("div");
            imgDiv.classList.add("game-img");
            imgDiv.style.backgroundImage = `url(${game.image})`;
            imgDiv.style.backgroundSize = "cover";
            imgDiv.style.backgroundPosition = "center";

            const overlay = document.createElement("div");
            overlay.classList.add("game-overlay");

            const overlayTitle = document.createElement("div");
            overlayTitle.classList.add("game-overlay-title");
            overlayTitle.textContent = game.title;

            overlay.appendChild(overlayTitle);

            const titleDiv = document.createElement("div");
            titleDiv.classList.add("game-title");
            titleDiv.textContent = game.title;

            card.appendChild(imgDiv);
            card.appendChild(overlay);
            card.appendChild(titleDiv);

            container.appendChild(card);
        });
    }

    private previousImage(): void {
        if (this.carouselImages.length === 0) return;

        this.currentIndex = (this.currentIndex - 1 + this.carouselImages.length) % this.carouselImages.length;
        this.updateCarouselImage();
    }

    private nextImage(): void {
        if (this.carouselImages.length === 0) return;

        this.currentIndex = (this.currentIndex + 1) % this.carouselImages.length;
        this.updateCarouselImage();
    }

    private render(): void {
        if (!this.shadowRoot) return;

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
        .carousel-wrapper {
            position: relative;
            width: 60%;
        }
        .carousel-image {
            width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 10px;
            transition: filter 0.3s ease, opacity 0.3s ease;
        }
        .carousel-image.fade-out {
            opacity: 0;
        }
        .carousel-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            opacity: 0;
            border-radius: 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: opacity 0.3s ease;
        }
        .carousel-title {
            color: white;
            font-size: 2rem;
            font-weight: bold;
            text-align: center;
            pointer-events: none;
        }
        .carousel-wrapper:hover .carousel-image {
            filter: blur(3px);
        }
        .carousel-wrapper:hover .carousel-overlay {
            opacity: 1;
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
            left: 10px;
        }
        .arrow.right {
            right: 10px;
        }
        .games-section {
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            margin: 2rem;
        }
        .game-card {
            position: relative;
            width: 150px;
            text-align: center;
            margin-bottom: 2rem;
            cursor: pointer;
        }
        .game-img {
            width: 100%;
            height: 150px;
            background-color: #ccc;
            background-size: cover;
            background-position: center;
            border-radius: 10px;
            transition: filter 0.3s ease;
        }
        .game-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 150px;
            background-color: rgba(0, 0, 0, 0.5);
            opacity: 0;
            border-radius: 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: opacity 0.3s ease;
        }
        .game-overlay-title {
            color: white;
            font-size: 1.2rem;
            font-weight: bold;
            text-align: center;
            pointer-events: none;
        }
        .game-card:hover .game-img {
            filter: blur(2px);
        }
        .game-card:hover .game-overlay {
            opacity: 1;
        }
        `;

        this.shadowRoot.innerHTML = `
            <style>${style}</style>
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

                <div class="carousel-wrapper">
                    <img id="carousel-game-image" class="carousel-image" src="" alt="Game Image"/>
                    <div class="carousel-overlay">
                        <div class="carousel-title"></div>
                    </div>
                </div>

                <div class="arrow right">&#10095;</div>
            </div>

            <div class="games-section" id="game-preview"></div>
        `;
    }
}

window.customElements.define("home-page", HomePageComponent);
