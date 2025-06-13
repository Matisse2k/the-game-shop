import { cartResponse } from "@shared/types";
import { Game } from "@web/interfaces/IGetGameService";
import { GetGameService } from "@web/services/GetGameService";
import { FavoriteGamesService } from "@web/services/WishlistsGamesService";
import { LoggedInUser } from "@shared/types";
import { UserService } from "@web/services/UserService";
import { ICartService } from "@web/interfaces/ICartService";
import { CartService } from "@web/services/CartService";
import { NavigationComponent } from "@web/components/NavigationComponent";

class GameDetailsPageComponent extends HTMLElement {
    private gameService: GetGameService = new GetGameService();
    private _cartService: ICartService = new CartService();
    private game: Game | null = null;
    private isInWishlist: boolean = false;
    private gameId: number = this.getGameIdFromUrl()!;
    private wishlistService: FavoriteGamesService = new FavoriteGamesService();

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
        if (!gameId) {
            console.error("No game ID provided in URL.");
            this.renderError("No game ID found.");
            return;
        }

        try {
            this.game = await this.gameService.getGameById(gameId);
            console.log(this.game);
            this.render();
            this.attachEventListeners();
        }
        catch (error) {
            console.error("Error loading game:", error);
            this.renderError("Error loading the game.");
        }
    }

    private attachEventListeners(): void {
        // Add event listeners for the wishlist and favourite buttons
        const wishlistBtn: Element | null | undefined = this.shadowRoot?.querySelector("#wishlist-btn");
        const favouriteBtn: Element | null | undefined = this.shadowRoot?.querySelector("#add-btn");
        const buyButton: Element | null | undefined = this.shadowRoot?.querySelector(".primary-button");

        wishlistBtn?.addEventListener("click", () => this.toggleWishlist());
        favouriteBtn?.addEventListener("click", () => this.toggleFavourite());
        buyButton?.addEventListener("click", () => this.addToCart());
    }

    private toggleFavourite(): void {
        const favouriteBtn: HTMLElement = this.shadowRoot?.querySelector("#add-btn") as HTMLElement;
        favouriteBtn.classList.toggle("active");
        console.log(`Toggled favourite for game ${this.game?.id}`);
    }

    private showMessage(message: string): void {
        const msg: HTMLDivElement = document.createElement("div");
        msg.textContent = message;
        msg.style.position = "fixed";
        msg.style.bottom = "40px";
        msg.style.left = "50%";
        msg.style.transform = "translateX(-50%)";
        msg.style.background = "#373e98";
        msg.style.color = "white";
        msg.style.padding = "16px 32px";
        msg.style.borderRadius = "8px";
        msg.style.zIndex = "9999";
        msg.style.fontWeight = "bold";
        this.shadowRoot!.appendChild(msg);

        setTimeout(() => {
            msg.remove();
        }, 3000);
    }

    private async toggleWishlist(): Promise<void> {
        const wishlistBtn: HTMLElement = this.shadowRoot?.querySelector("#wishlist-btn") as HTMLElement;
        try {
            const userInfo: LoggedInUser | undefined = await new UserService().getUser();

            if (!userInfo) {
                this.showMessage("Je moet ingelogd zijn om een spel aan je wishlist toe te voegen.");
                return;
            }
            const isInWishlist: boolean = wishlistBtn.getAttribute("data-in-wishlist") === "true";

            if (!isInWishlist) {
                await this.wishlistService.postGameFavorite(this.gameId);
                wishlistBtn.setAttribute("data-in-wishlist", "true");
                this.showMessage("Spel toegevoegd aan je wishlist!");
            }
            else {
                await this.wishlistService.getFavoriteGames();
                wishlistBtn.setAttribute("data-in-wishlist", "false");
                this.showMessage("Spel komt voor in je wishlist!");
            }
        }
        catch (error: unknown) {
            console.error("Error toggling wishlist:", error);

            if (typeof error === "object" && error !== null && "response" in error && typeof (error as { response: { status?: number } }).response.status === "number" && (error as { response: { status: number } }).response.status === 401) {
                this.showMessage("Je bent niet ingelogd. Log in om dit spel aan je wishlist toe te voegen.");
            }
            else {
                this.showMessage("Deze spel komt voor in je wishlist!");
            }
        }
    }

    private async addToCart(): Promise<void> {
        const buyButton: HTMLButtonElement = this.shadowRoot?.querySelector(".primary-button") as HTMLButtonElement;
        const gameId: number | null = this.getGameIdFromUrl();

        if (!gameId) {
            console.error("No game ID available for adding to cart");
            return;
        }

        try {
            // Disable button during request
            buyButton.disabled = true;
            buyButton.textContent = "Adding...";

            console.log("Adding game to cart, gameId:", gameId);
            const cartResponse: cartResponse = await this._cartService.addToCart(gameId);

            if (cartResponse.success) {
                console.log("Added to cart successfully");
                buyButton.textContent = "Added to Cart!";
                buyButton.style.backgroundColor = "#28a745";

                // Update cart counter in navigation
                this.updateNavigationCartCounter();

                // Optional: Show success message
                this.showSuccessMessage("Product added to cart!");

                // Reset button after 3 seconds
                setTimeout(() => {
                    buyButton.textContent = "Add to cart";
                    buyButton.style.backgroundColor = "#ecae20";
                    buyButton.disabled = false;
                }, 3000);
            }
            else {
                console.error("Failed to add to cart");
                console.error(cartResponse.message);

                // Check if the error message indicates the item is already in cart
                if (cartResponse.message && cartResponse.message.toLowerCase().includes("already in")) {
                    buyButton.textContent = "Already in Cart";
                    buyButton.style.backgroundColor = "#ff8c00"; // Better orange color
                    this.showMessage("This game is already in your cart!");

                    // Reset button after 3 seconds
                    setTimeout(() => {
                        buyButton.textContent = "Add to cart";
                        buyButton.style.backgroundColor = "#ecae20";
                        buyButton.disabled = false;
                    }, 3000);
                }
                else {
                    buyButton.textContent = "Error - Try Again";
                    buyButton.disabled = false;

                    // Reset button after 2 seconds
                    setTimeout(() => {
                        buyButton.textContent = "Add to cart";
                    }, 2000);
                }
            }
        }
        catch (error) {
            console.error("Error adding to cart:", error);
            buyButton.textContent = "Error - Try Again";
            buyButton.disabled = false;

            // Reset button after 2 seconds
            setTimeout(() => {
                buyButton.textContent = "Add to cart";
            }, 2000);
        }
    }

    private updateNavigationCartCounter(): void {
        const navigationElement: NavigationComponent | null = document.querySelector("webshop-navigation");
        if (navigationElement) {
            void navigationElement.refreshCartCounter();
        }
    }

    private showSuccessMessage(message: string): void {
        // Create a temporary success message
        const successDiv: HTMLDivElement = document.createElement("div");
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #28a745;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            font-weight: bold;
            transition: all 0.3s ease;
        `;
        successDiv.textContent = message;

        document.body.appendChild(successDiv);

        // Remove message after 3 seconds
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }

    private renderError(message: string): void {
        const style: string = `
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            }
            
            body {
                margin: 0;
                padding: 0;
            }
            
            .container {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                padding: 40px;
                background-color: #373e98;
                box-sizing: border-box;
            }
            
            .error-card {
                max-width: 600px;
                width: 100%;
                background: white;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                padding: 30px;
                text-align: center;
            }
            
            .error-title {
                color: #373e98;
                font-size: 24px;
                margin-bottom: 15px;
            }
            
            .error-message {
                color: #ff3860;
                font-size: 18px;
                margin-bottom: 20px;
            }
            
            .back-button {
                background-color: #ecae20;
                color: #373e98;
                border: none;
                border-radius: 30px;
                padding: 10px 20px;
                font-weight: bold;
                font-size: 16px;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            }
            
            .back-button:hover {
                background-color: #d9a01c;
                transform: translateY(-2px);
                box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
            }
        `;

        this.shadowRoot!.innerHTML = `
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
            <style>${style}</style>
            <div class="container">
                <div class="error-card">
                    <h2 class="error-title">Error</h2>
                    <p class="error-message">${message}</p>
                    <button class="back-button" id="back-btn">
                        <i class="fas fa-arrow-left"></i> Back to Home
                    </button>
                </div>
            </div>
        `;

        this.shadowRoot?.querySelector("#back-btn")?.addEventListener("click", () => {
            window.location.href = "/index.html";
        });
    }

    private render(): void {
        console.log(this.game);
        const style: string = `
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            }
            
            :host {
                display: block;
                width: 100%;
                height: 100%;
                background-color: #373e98;
            }
            
            body {
                margin: 0;
                padding: 0;
            }
            
            .container {
                width: 100%;
                min-height: 100vh;
                padding: 40px;
                background-color: #373e98;
                box-sizing: border-box;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            
            .game-card {
                background: white;
                border-radius: 20px;
                box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
                overflow: hidden;
                display: flex;
                flex-direction: column;
                max-width: 900px;
                width: 100%;
                margin: 0 auto;
            }
            
            .game-image-container {
                width: 100%;
                height: 400px;
                overflow: hidden;
                position: relative;
            }
            
            .game-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
            }
            
            .game-content {
                padding: 30px;
                display: flex;
                flex-direction: column;
            }
            
            .title-and-actions {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 20px;
            }
            
            .back-and-title-section {
                display: flex;
                flex-direction: column;
                gap: 20px;
                margin-bottom: 20px;
            }
            
            .game-header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 15px;
            }
            
            .game-title-container {
                flex: 1;
            }
            
            .game-title {
                font-size: 2.4rem;
                font-weight: 700;
                color: #373e98;
                margin-bottom: 10px;
            }
            
            .game-price {
                font-size: 1.8rem;
                font-weight: 700;
                color: #ecae20;
                margin: 15px 0 25px 0;
                padding: 10px 0;
                border-bottom: 2px solid rgba(236, 174, 32, 0.2);
            }
            
            .action-buttons {
                display: flex;
                gap: 10px;
            }
            
            .action-button {
                width: 42px;
                height: 42px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background-color: white;
                border: 2px solid #373e98;
                color: #373e98;
                font-size: 1.2rem;
                cursor: pointer;
                transition: all 0.3s ease;
                padding: 8px;
            }
            
            .action-button:hover {
                background-color: #373e98;
                color: white;
                transform: scale(1.1);
                box-shadow: 0 5px 15px rgba(55, 62, 152, 0.3);
            }

            .action-icon {
                width: 20px;
                height: 20px;
                object-fit: contain;
                filter: brightness(0) saturate(100%) invert(22%) sepia(30%) saturate(2618%) hue-rotate(228deg) brightness(96%) contrast(104%);
                transition: all 0.3s ease;
            }

            .action-button:hover .action-icon {
                filter: brightness(0) saturate(100%) invert(100%);
            }
            
            .game-description {
                color: #444;
                line-height: 1.8;
                font-size: 1.1rem;
                margin-bottom: 35px;
                max-height: 300px;
                overflow-y: auto;
                padding: 20px;
                background-color: #f8f9fa;
                border-radius: 12px;
                border-left: 4px solid #ecae20;
            }
            
            .game-description::-webkit-scrollbar {
                width: 6px;
            }
            
            .game-description::-webkit-scrollbar-thumb {
                background-color: #ecae20;
                border-radius: 3px;
            }
            
            .game-buttons {
                display: flex;
                gap: 15px;
                margin-top: 20px;
            }
            
            .game-button {
                padding: 12px 24px;
                border-radius: 30px;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                border: none;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100%;
            }
            
            .primary-button {
                background-color: #ecae20;
                color: #373e98;
                box-shadow: 0 4px 10px rgba(236, 174, 32, 0.3);
            }
            
            .primary-button:hover:not(:disabled) {
                background-color: #d9a01c;
                transform: translateY(-3px);
                box-shadow: 0 6px 15px rgba(236, 174, 32, 0.4);
            }

            .wishlist-icon {
                width: 24px;
                height: 24px;
            }
            
            .primary-button:disabled {
                opacity: 0.7;
                cursor: not-allowed;
                transform: none;
            }
            
            .back-button {
                background-color: #ecae20;
                color: #373e98;
                border: none;
                border-radius: 30px;
                padding: 12px 24px;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 10px rgba(236, 174, 32, 0.3);
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 580px;
                width: fit-content;
            }
            
            .back-button:hover {
                background-color: #d9a01c;
                transform: translateY(-3px);
                box-shadow: 0 6px 15px rgba(236, 174, 32, 0.4);
            }
            
            .back-button i {
                font-size: 14px;
            }
            
            @media (max-width: 900px) {
                .game-card {
                    max-width: 600px;
                }
                
                .game-image-container {
                    height: 350px;
                }
                
                .game-content {
                    padding: 20px;
                }
                
                .game-title {
                    font-size: 2rem;
                }
                
                .back-button {
                    padding: 14px 28px;
                    font-size: 1rem;
                }
                
                .back-button i {
                    font-size: 14px;
                }
                
                .title-and-actions {
                    flex-direction: column;
                    gap: 15px;
                }
                
                .action-buttons {
                    align-self: flex-end;
                }
                
                .container {
                    flex-direction: column;
                    align-items: center;
                }
            }
            
            @media (max-width: 600px) {
                .container {
                    padding: 20px;
                }
                
                .back-button {
                    padding: 12px 24px;
                    font-size: 0.9rem;
                }
                
                .back-button i {
                    font-size: 12px;
                }
                
                .title-and-actions {
                    flex-direction: column;
                    gap: 10px;
                }
                
                .action-buttons {
                    align-self: flex-end;
                }
                
                .back-button {
                    padding: 8px 16px;
                    font-size: 0.8rem;
                }
                
                .back-button i {
                    font-size: 10px;
                }
                
                .game-header {
                    flex-direction: column;
                    gap: 15px;
                }
                
                .action-buttons {
                    align-self: flex-end;
                }
                
                .game-image-container {
                    height: 250px;
                }
                
                .game-title {
                    font-size: 1.8rem;
                }
                
                .game-description {
                    font-size: 1rem;
                    max-height: 250px;
                    padding: 15px;
                }
                
                .game-price {
                    font-size: 1.5rem;
                    margin: 10px 0 20px 0;
                }
            }
        `;

        this.shadowRoot!.innerHTML = `
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
            <style>${style}</style>
            <div class="container">
                <button class="back-button" id="back-button">
                    Back
                </button>
                <div class="game-card">
                <div class="game-image-container">
                <img src="${this.game?.image ?? ""}" alt="${this.game?.title ?? "Game image"}" class="game-image" />
                </div>
                
                <div class="game-content">
                <div class="game-header">
                    <div class="game-title-container">
                    <h1 class="game-title">${this.game?.title ?? "Game Title"}</h1>
                    </div>
                    
                    <div class="action-buttons">
                        <!-- Wishlist heart button -->
                        <button  class="action-button" id="wishlist-btn" title="Add to wishlist">
                            <img src="assets/images/wishlist.png" alt="Wishlist" class="wishlist-icon">
                        </button>
                    </div>
                </div>
                
                <div class="game-price">
                    €${this.game?.price ?? "69,99"}
                </div>
                
                <div class="game-description">
                    ${this.game?.description ?? "Game description will be available soon. Check back later for full details about gameplay, features, and story."}
                </div>
                
                <div class="game-buttons">
                    <button class="game-button primary-button">
                        Add to cart
                    </button>
                </div>
                </div>
            </div>
            </div>
        `;

        const wishlistBtn: HTMLElement | null = this.shadowRoot!.querySelector("#wishlist-btn");
        if (wishlistBtn) {
            wishlistBtn.addEventListener("click", () => {
                this.isInWishlist = !this.isInWishlist;
                wishlistBtn.classList.toggle("in-wishlist", this.isInWishlist);
            });
        }

        // Add back button event listener
        const backButton: HTMLElement | null = this.shadowRoot!.querySelector("#back-button");
        if (backButton) {
            backButton.addEventListener("click", () => {
                window.location.href = "games.html";
            });
        }
    }
}

window.customElements.define("game-details-page", GameDetailsPageComponent);
