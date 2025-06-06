import { GameFavoriteQueryResult, IWishlistGamesService } from "@web/interfaces/IWishGamesService";
import { FavoriteGamesService } from "@web/services/WishlistsGamesService";
// import { Game } from "@web/interfaces/IGetGameService";

/**
 * Web component voor de wishlist-pagina.
 */
class WishlistPageComponent extends HTMLElement {
    private wishlistService: IWishlistGamesService = new FavoriteGamesService();
    private wishlistItems: GameFavoriteQueryResult[] = [];
    // private game: Game | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        void this.loadWishlistItems();
    }

    private async loadWishlistItems(): Promise<void> {
        try {
            this.wishlistItems = await this.wishlistService.getFavoriteGames();
            this.renderWishlistItems();
        }
        catch (error) {
            console.error("Error loading wishlist items:", error);
        }
    }

    private render(): void {
        const style: string = `
            * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
            .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
            .section-title {
                font-size: 1.8rem;
                font-weight: 600;
                margin: 2rem 0 1.5rem;
                color: black;
                text-align: left;
                position: relative;
                padding-bottom: 0.5rem;
            }
            .section-title::after {
                content: ''; position: absolute; bottom: 0; left: 50%;
                transform: translateX(-50%); width: 50px; height: 4px;
                background-color: white;
            }
            .wishlist-items {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                gap: 20px;
                margin-top: 20px;
            }
            .wishlist-item {
                display: flex;
                flex-direction: column;
                padding: 15px;
                border: 1px solid #ccc;
                border-radius: 8px;
                background-color: #f9f9f9;
                transition: all 0.3s ease;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                height: 280px; /* Vaste hoogte per item */
            }
            .wishlist-item:hover { 
                background-color: #f1f1f1; 
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0,0,0,0.15);
            }
            .wishlist-item img {
                width: 100%;
                height: 120px;
                border-radius: 8px;
                margin-bottom: 10px;
                object-fit: cover;
            }
            .game-info {
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 8px;
                overflow: hidden;
            }
            .wishlist-item h3 { 
                font-size: 1.1rem; 
                margin: 0; 
                color: #333;
                font-weight: 600;
            }
            .wishlist-item p { 
                font-size: 0.85rem; 
                color: #666; 
                margin: 0;
                line-height: 1.4;
                /* Tekst truncation voor lange beschrijvingen */
                display: -webkit-box;
                -webkit-line-clamp: 3; /* Maximaal 3 regels */
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .button-container {
                margin-top: auto;
                padding-top: 10px;
            }
            .wishlist-item button {
                background-color: #ecae20; 
                color: white; 
                border: none;
                padding: 8px 12px; 
                border-radius: 6px; 
                cursor: pointer;
                transition: background-color 0.3s;
                font-size: 0.9rem;
                font-weight: 500;
                width: 100%;
            }
            .wishlist-item button:hover { 
                background-color: #d89e1a; 
            }
            
            @media (max-width: 768px) {
                .wishlist-items {
                    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                    gap: 15px;
                }
                .wishlist-item {
                    padding: 12px;
                    height: 260px;
                }
                .wishlist-item img {
                    height: 100px;
                }
            }
            
            @media (max-width: 480px) {
                .wishlist-items {
                    grid-template-columns: 1fr;
                }
                .wishlist-item {
                    height: 240px;
                }
            }
        `;

        const container: HTMLDivElement = document.createElement("div");
        container.className = "container";
        container.innerHTML = `
            <h1 class="section-title">Welcome to your wishlist</h1>
            <div id="wishlist-items" class="wishlist-items"></div>
        `;

        const styleElement: HTMLStyleElement = document.createElement("style");
        styleElement.textContent = style;

        this.shadowRoot?.appendChild(styleElement);
        this.shadowRoot?.appendChild(container);
        this.renderWishlistItems();
    }

    private renderWishlistItems(): void {
        if (!this.shadowRoot) return;
        const wishlistItemsContainer: HTMLDivElement = this.shadowRoot.querySelector("#wishlist-items") as HTMLDivElement;
        wishlistItemsContainer.innerHTML = "";

        this.wishlistItems.forEach(item => {
            const itemElement: HTMLDivElement = document.createElement("div");
            itemElement.className = "wishlist-item";
            itemElement.innerHTML = `
                <img src="${item.image ?? ""}" alt="${item.title ?? "Game image"}" class="game-image" />
                <div class="game-info">
                    <h3>${item.title ?? "Untitled Game"}</h3>
                    <p>${item.description ?? ""}</p>
                </div>
                <div class="button-container">
                    <button class="remove-button" data-id="${item.id}">Remove</button>
                </div>
            `;
            wishlistItemsContainer.appendChild(itemElement);
        });

        this.attachEventListeners();
    }

    private removeItemFromWishlist(id: number): void {
        this.wishlistItems = this.wishlistItems.filter(item => item.id !== id);
        this.renderWishlistItems();
        void this.wishlistService.deleteGameFavorite(id);
    }

    private attachEventListeners(): void {
        const buttons: NodeListOf<HTMLButtonElement> | undefined = this.shadowRoot?.querySelectorAll<HTMLButtonElement>(".remove-button");
        buttons?.forEach(button => {
            button.addEventListener("click", event => {
                const id: number = parseInt((event.target as HTMLButtonElement).dataset.id || "0", 10);
                this.removeItemFromWishlist(id);
            });
        });
    }
}

customElements.define("wishlist-page", WishlistPageComponent);
