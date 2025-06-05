import { GameFavoriteQueryResult, IWishlistGamesService } from "@web/interfaces/IWishGamesService";
import { FavoriteGamesService } from "@web/services/WishlistsGamesService";

/**
 * Web component voor de wishlist-pagina in Steam-stijl.
 */
class WishlistPageComponent extends HTMLElement {
    private wishlistService: IWishlistGamesService = new FavoriteGamesService();
    private wishlistItems: GameFavoriteQueryResult[] = [];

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
        
            * { 
                box-sizing: border-box; 
                margin: 0; 
                padding: 0; 
                font-family: "Motiva Sans", Arial, Helvetica, sans-serif; 
            }

            element.style {
            background: #000000;
            }

            body {
                background: #2c2f33;
            }

            .container { 
                max-width: 1200px; 
                margin: 0 auto; 
                padding: 20px; 
                background: linear-gradient(135deg, #373e98 0%, #373e98 100%);
                min-height: 100vh;
                color: #c6d4df;
            }
            
            .header {
                display: flex;
                align-items: center;
                margin-bottom: 30px;
                padding-bottom: 20px;
                border-bottom: 1px solid #3c4146;
            }
            
            .header-icon {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #373e98 0%, #1976d2 100%);
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 20px;
                font-size: 24px;
                color: white;
            }
            
            .header-content h1 {
                font-size: 2.2rem;
                font-weight: 300;
                color: white;
                margin-bottom: 5px;
            }
            
            .wishlist-items {
                display: flex;
                flex-direction: column;
                gap: 1px;
                background:  #373e98;
                border-radius: 4px;
                overflow: hidden;
            }
            
            .wishlist-item {
                display: flex;
                background:  #373e98;
                padding: 20px;
                transition: all 0.2s;
                position: relative;
                min-height: 130px;
            }
            
            .wishlist-item:hover {
                background: # #
                373e98;
                transform: translateX(4px);
            }
            
            .rank-number {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                font-size: 18px;
                font-weight: bold;
                color: #8f98a0;
                margin-right: 20px;
            }
            
            .game-image-container {
                width: 230px;
                height: 107px;
                border-radius: 4px;
                overflow: hidden;
                margin-right: 20px;
                flex-shrink: 0;
                position: relative;
            }
          
            .game-image-container img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                transition: transform 0.3s;
            }
            
            .wishlist-item:hover .game-image-container img {
                transform: scale(1.05);
            }
            
            .game-content {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                min-height: 107px;
            }
            
            .game-title {
                font-size: 18px;
                font-weight: 400;
                color: white;
                margin-bottom: 10px;
                text-decoration: none;
                transition: color 0.2s;
            }
            
            .game-title:hover {
                color: #4c9aff;
            }
            
            .game-description {
                font-size: 13px;
                color: #ecae20;
                line-height: 1.4;
                margin-bottom: 15px;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }

            
            .game-actions {
                display: flex;
                align-items: center;
                justify-content: flex-end;
            }
            
            .btn-remove {
                background: transparent;
                color: #ecae20;
                border: 3px solid #3c4146;
                padding: 8px 16px;
                border-radius: 4px;
                cursor: pointer;
                font-size: 12px;
                transition: all 0.2s;
                text-transform: uppercase;
            }
            
            .btn-remove:hover {
                background: red;
                border-color:rgb(195, 143, 23);
                color: #ecae20;
            }
            
            @media (max-width: 768px) {
                .wishlist-item {
                    flex-direction: column;
                    padding: 15px;
                }
                
                .rank-number {
                    display: none;
                }
                
                .game-image-container {
                    width: 100%;
                    height: 200px;
                    margin-right: 0;
                    margin-bottom: 15px;
                }
            }
        `;

        const container: HTMLDivElement = document.createElement("div");
        container.className = "container";
        container.innerHTML = `
            <div class="header">
                <div class="header-icon">🎮</div>
                <div class="header-content">
                    <h1>Welcome to your wishlist</h1>
                </div>
            </div>
            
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

        this.wishlistItems.forEach((item, index) => {
            const itemElement: HTMLDivElement = document.createElement("div");
            itemElement.className = "wishlist-item";

            itemElement.innerHTML = `
                <div class="rank-number">${index + 1}</div>
                <div class="game-image-container">
                    <img src="${item.image ?? ""}" alt="${item.title ?? "Game image"}" />
                </div>
                <div class="game-content">
                    <h3 class="game-title">${item.title ?? "Untitled Game"}</h3>
                                    <div class="price-tag">${item.price}</div>
                    <div class="game-description">
                        ${item.description ?? ""}
                    </div>
                    <div class="game-actions">
                        <button class="btn-remove remove-button" data-id="${item.id}">Remove</button>
                    </div>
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
