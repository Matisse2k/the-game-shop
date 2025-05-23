import { GameImage } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";

class HomePageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private allGames: GameImage[] = []; // Dit is de lijst met ALLE games
    private carouselImages: GameImage[] = [];
    private currentIndex: number = 0;
    private autoPlayInterval: number | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        void this.loadImages();

        // Start auto-play for carousel
        this.startAutoPlay();
    }

    public disconnectedCallback(): void {
    // Clear auto-play interval when component is removed
        // Clear auto-play interval when component is removed
        if (this.autoPlayInterval) {
            window.clearInterval(this.autoPlayInterval);
        }
    }

    private startAutoPlay(): void {
        this.autoPlayInterval = window.setInterval(() => {
            this.nextImage();
        }, 5000); // Change image every 5 seconds
    }

    private async loadImages(): Promise<void> {
        try {
            this.allGames = await this.gameService.getAllGameImages(); // Laadt alle games uit de database
            this.previewGames(this.allGames); // Laadt een subset van games voor preview
            this.loadCarouselImages(this.allGames); // Laadt carousel games
        }
        catch (error) {
            console.error("Error loading game images:", error);
        }
    }

    private previewGames(images: GameImage[]): void {
        const previewGames: GameImage[] = this.getRandomGames(images, 5); // Changed from 8 to 5 games
        this.updatePreviewImages(previewGames);
    }

    private getRandomGames(allGames: GameImage[], amount: number): GameImage[] {
        const shuffled: GameImage[] = [...allGames].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, amount);
    }

    private loadCarouselImages(images: GameImage[]): void {
        this.carouselImages = this.getRandomGames(images, 5);
        this.currentIndex = 0;
        this.updateCarouselImage();

        // Add carousel navigation with indicators
        this.createCarouselIndicators();

        this.shadowRoot?.querySelector(".arrow.left")?.addEventListener("click", () => {
            if (this.autoPlayInterval) window.clearInterval(this.autoPlayInterval);
            this.previousImage();
            this.startAutoPlay();
        });
        this.shadowRoot?.querySelector(".arrow.right")?.addEventListener("click", () => {
            if (this.autoPlayInterval) window.clearInterval(this.autoPlayInterval);
            this.nextImage();
            this.startAutoPlay();
        });

        // Add click handler for carousel image to navigate to game details
        const carouselWrapper: HTMLElement | null = this.shadowRoot ? this.shadowRoot.querySelector(".carousel-wrapper") : null;
        carouselWrapper?.addEventListener("click", () => {
            if (this.carouselImages.length && this.carouselImages[this.currentIndex]) {
                this.navigateToGameDetails(this.carouselImages[this.currentIndex].id);
            }
        });
    }

    private createCarouselIndicators(): void {
        const indicatorsContainer: HTMLElement | null = this.shadowRoot?.querySelector(".carousel-indicators") as HTMLElement | null;
        if (!indicatorsContainer || !this.carouselImages.length) return;

        indicatorsContainer.innerHTML = "";

        this.carouselImages.forEach((_, index) => {
            const indicator: HTMLDivElement = document.createElement("div");
            indicator.classList.add("indicator");
            if (index === this.currentIndex) {
                indicator.classList.add("active");
            }

            indicator.addEventListener("click", () => {
                if (this.autoPlayInterval) window.clearInterval(this.autoPlayInterval);
                this.currentIndex = index;
                this.updateCarouselImage();
                this.startAutoPlay();
            });

            indicatorsContainer.appendChild(indicator);
        });
    }

    private updateCarouselImage(): void {
        const carouselImageElement: HTMLImageElement = this.shadowRoot?.getElementById("carousel-game-image") as HTMLImageElement;
        const container: HTMLElement | null = carouselImageElement.parentElement || null;
        const indicators: NodeListOf<Element> = this.shadowRoot?.querySelectorAll(".indicator") as NodeListOf<Element>;

        if (!this.carouselImages.length || !container) return;

        let overlay: HTMLDivElement | null = container.querySelector(".carousel-overlay");
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.classList.add("carousel-overlay");
            const title: HTMLDivElement = document.createElement("div");
            title.classList.add("carousel-title");
            overlay.appendChild(title);
            container.appendChild(overlay);
        }

        const overlayTitle: HTMLDivElement = overlay.querySelector(".carousel-title") as HTMLDivElement;

        carouselImageElement.classList.add("fade-out");

        setTimeout(() => {
            carouselImageElement.src = this.carouselImages[this.currentIndex].image;
            overlayTitle.textContent = this.carouselImages[this.currentIndex].title;
            carouselImageElement.classList.remove("fade-out");

            // Update indicators
            indicators.forEach((indicator, index) => {
                if (index === this.currentIndex) {
                    indicator.classList.add("active");
                }
                else {
                    indicator.classList.remove("active");
                }
            });
        }, 300);
    }

    private updatePreviewImages(previewGames: GameImage[]): void {
        if (!this.shadowRoot) return;
        const container: HTMLElement | null = this.shadowRoot.getElementById("game-preview");
        if (!container) return;

        container.innerHTML = "";

        previewGames.forEach(game => {
            const card: HTMLDivElement = document.createElement("div");
            card.classList.add("game-card");
            card.addEventListener("click", () => this.onGameClick(game));

            const imgDiv: HTMLDivElement = document.createElement("div");
            imgDiv.classList.add("game-img");
            imgDiv.style.backgroundImage = `url(${game.image})`;
            imgDiv.style.backgroundSize = "cover";
            imgDiv.style.backgroundPosition = "center";

            const overlay: HTMLDivElement = document.createElement("div");
            overlay.classList.add("game-overlay");

            const overlayTitle: HTMLDivElement = document.createElement("div");
            overlayTitle.classList.add("game-overlay-title");
            overlayTitle.textContent = game.title;

            const buyButton: HTMLButtonElement = document.createElement("button");
            buyButton.classList.add("play-button");
            buyButton.textContent = "Buy Now";

            // Prevent event propagation when clicking the button (optional)
            buyButton.addEventListener("click", event => {
                event.stopPropagation();
                this.navigateToGameDetails(game.id);
            });

            overlay.appendChild(overlayTitle);
            overlay.appendChild(buyButton);

            const titleDiv: HTMLDivElement = document.createElement("div");
            titleDiv.classList.add("game-title");
            titleDiv.textContent = game.title;

            card.appendChild(imgDiv);
            card.appendChild(overlay);
            card.appendChild(titleDiv);

            container.appendChild(card);
        });
    }

    private onGameClick(game: GameImage): void {
        // Replace alert with navigation to game details page
        this.navigateToGameDetails(game.id);
    }

    private navigateToGameDetails(gameId: number): void {
        // Navigate to game details page with the game ID
        window.location.href = `/game-details.html?id=${gameId}`;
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

    private attachSearchHandler(): void {
        if (!this.shadowRoot) return;
        const searchInput: HTMLInputElement | null = this.shadowRoot.getElementById("search-input") as HTMLInputElement | null;
        const suggestions: HTMLElement | null = this.shadowRoot.getElementById("search-suggestions");

        if (!searchInput || !suggestions) return;

        searchInput.addEventListener("input", event => {
            const query: string = (event.target as HTMLInputElement).value.toLowerCase();
            if (query) {
                const filteredGames: GameImage[] = this.allGames.filter(game => game.title.toLowerCase().includes(query));
                this.showSearchSuggestions(filteredGames, suggestions);
            }
            else {
                suggestions.style.display = "none";
            }
        });

        // Close suggestions when clicking outside
        document.addEventListener("click", event => {
            if (event.target !== searchInput) {
                suggestions.style.display = "none";
            }
        });
    }

    private showSearchSuggestions(filteredGames: GameImage[], suggestions: HTMLElement): void {
        suggestions.innerHTML = "";
        if (filteredGames.length) {
            suggestions.style.display = "block";
            filteredGames.forEach(game => {
                const suggestionItem: HTMLDivElement = document.createElement("div");
                suggestionItem.textContent = game.title;
                suggestionItem.addEventListener("click", () => {
                    // Update to navigate to game details instead of showing alert
                    this.navigateToGameDetails(game.id);
                    suggestions.style.display = "none";
                    (this.shadowRoot?.getElementById("search-input") as HTMLInputElement).value = game.title;
                });
                suggestions.appendChild(suggestionItem);
            });
        }
        else {
            suggestions.style.display = "none";
        }
    }

    private render(): void {
        if (!this.shadowRoot) return;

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
        padding: 0 20px;
        }
        
        .search-bar {
        display: flex;
        justify-content: center;
        margin: 1.5rem 0;
        position: relative;
        }
        
        .search-bar input {
        width: 800px;
        padding: 12px 20px;
        border-radius: 30px;
        border: 2px solid #373e98;
        background-color: rgba(255, 255, 255, 0.9);
        transition: all 0.3s ease;
        font-size: 1rem;
        box-shadow: 0 4px 12px rgba(55, 62, 152, 0.1);
        }
        
        .search-bar input:focus {
        border-color: #ecae20;
        outline: none;
        box-shadow: 0 4px 12px rgba(236, 174, 32, 0.2);
        }
        
        .search-bar input::placeholder {
        color: #888;
        }
        
        .search-suggestions {
        position: absolute;
        top: 45px;
        background-color: white;
        border: 1px solid #ecae20;
        border-radius: 15px;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
        width: 800px;
        max-height: 300px;
        overflow-y: auto;
        z-index: 10;
        display: none;
        }
        
        .search-suggestions div {
        padding: 12px 20px;
        cursor: pointer;
        transition: background-color 0.2s ease;
        border-bottom: 1px solid #f0f0f0;
        }
        
        .search-suggestions div:last-child {
        border-bottom: none;
        }
        
        .search-suggestions div:hover {
        background-color: rgba(236, 174, 32, 0.1);
        }
        
        .section-title {
        font-size: 1.8rem;
        font-weight: 600;
        margin: 2rem 0 1rem;
        color:rgb(255, 255, 255);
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
        
        .carousel {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 20px 0 40px;
        position: relative;
        }
        
        .carousel-wrapper {
        position: relative;
        width: 80%;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        cursor: pointer; /* Add cursor pointer to indicate clickable */
        transition: transform 0.3s ease;
        }
        
        .carousel-wrapper:hover {
        transform: scale(1.01); /* Subtle scale effect on hover */
        }
        
        .carousel-image {
        width: 100%;
        height: 400px;
        object-fit: cover;
        transition: opacity 0.5s ease, transform 0.5s ease;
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
        background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 30px;
        }
        
        .carousel-title {
        color: white;
        font-size: 2.2rem;
        font-weight: bold;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.6);
        margin-bottom: 10px;
        }
        
        .carousel-indicators {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 15px;
        }
        
        .indicator {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.5);
        cursor: pointer;
        transition: all 0.3s ease;
        }
        
        .indicator.active {
        width: 24px;
        border-radius: 6px;
        background-color: #ecae20;
        }
        
        .arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        font-size: 1.5rem;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
        z-index: 5;
        }
        
        .arrow:hover {
        background: #ecae20;
        color: white;
        }
        
        .arrow.left {
        left: 5%;
        }
        
        .arrow.right {
        right: 5%;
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
        cursor: pointer; /* Add cursor pointer to indicate clickable */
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
        
        .play-button {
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
        
        .play-button:hover {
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
        
        .featured-badge {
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
        
        @media (max-width: 768px) {
        .carousel-wrapper {
            width: 90%;
        }
        
        .carousel-image {
            height: 300px;
        }
        
        .carousel-title {
            font-size: 1.8rem;
        }
        
        .games-section {
            grid-template-columns: repeat(3, 1fr);
        }
        
        .section-title {
            font-size: 1.5rem;
        }
        }
        
        @media (max-width: 480px) {
        .carousel-image {
            height: 200px;
        }
        
        .carousel-title {
            font-size: 1.5rem;
        }
        
        .games-section {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }
        
        .game-img {
            height: 140px;
        }
        
        .game-overlay {
            height: 140px;
        }
        
        .game-overlay-title {
            font-size: 1.1rem;
        }
        }
        `;

        this.shadowRoot.innerHTML = `
        <style>${style}</style>
        <div class="container">
            <div class="search-bar">
            <input type="text" placeholder="Search for games..." id="search-input"/>
            <div class="search-suggestions" id="search-suggestions"></div>
            </div>

            <div class="carousel">
            <div class="arrow left">&#10094;</div>
            <div class="carousel-wrapper">
                <img id="carousel-game-image" class="carousel-image" src="" alt="Featured Game"/>
                <div class="carousel-overlay">
                <div class="carousel-title"></div>
                </div>
            </div>
            <div class="arrow right">&#10095;</div>
            </div>
            
            <div class="carousel-indicators"></div>

            <h2 class="section-title">Popular Games</h2>
            <div class="games-section" id="game-preview"></div>
        </div>
        `;

        this.attachSearchHandler();
    }
}

window.customElements.define("home-page", HomePageComponent);
