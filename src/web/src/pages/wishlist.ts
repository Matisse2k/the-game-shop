import { GameFavoriteQueryResult, IWishlistGamesService } from "@web/interfaces/IWishGamesService";
import { FavoriteGamesService } from "@web/services/WishlistsGamesService";

/**
 * Web component voor de wishlist-pagina.
 */
class WishlistPageComponent extends HTMLElement {
    private wishlistService: IWishlistGamesService = new FavoriteGamesService();
    private wishlistItems: GameFavoriteQueryResult[] = [];
    private game: Game | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        void this.loadWishlistItems();
    }

    private async loadWishlistItems(): Promise<void> {
        try {
            this.wishlistItems = await this.wishlistService.getFavoriteGames(); // ← aangepast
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
                font-size: 1.8rem; font-weight: 600; margin: 2rem 0 1.5rem;
                color: white; text-align: center; position: relative; padding-bottom: 0.5rem;
            }
            .section-title::after {
                content: ''; position: absolute; bottom: 0; left: 50%;
                transform: translateX(-50%); width: 50px; height: 4px;
                background-color: white;
            }
            .wishlist-item {
                display: flex; align-items: center; justify-content: space-between;
                padding: 10px; border: 1px solid #ccc; border-radius: 5px;
                margin-bottom: 10px; background-color: #f9f9f9;
                transition: background-color 0.3s;
            }
            .wishlist-item:hover { background-color: #f1f1f1; }
            .wishlist-item img {
                width: 50px; height: 50px; border-radius: 5px; margin-right: 10px;
            }
            .wishlist-item h3 { font-size: 1.2rem; margin: 0; }
            .wishlist-item p { font-size: 0.9rem; color: #666; margin: 0; }
            .wishlist-item button {
                background-color: #ecae20; color: white; border: none;
                padding: 5px 10px; border-radius: 5px; cursor: pointer;
                transition: background-color 0.3s;
            }
            .wishlist-item button:hover { background-color: #d89e1a; }
        `;

        const container: HTMLDivElement = document.createElement("div");
        container.className = "container";
        container.innerHTML = `
            <h1 class="section-title">Wishlist</h1>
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
            const itemElement = document.createElement("div");
            itemElement.className = "wishlist-item";
            itemElement.innerHTML = `
                <img src="${this.game?.image ?? ""}" alt="${this.game?.title ?? "Game image"}" class="game-image" />
                <div>
                    <p>Favorited: ${item.favorite ? "Yes" : "No"}</p>
                </div>
                <button class="remove-button" data-id="${item.id}">Remove</button>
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
        const buttons = this.shadowRoot?.querySelectorAll<HTMLButtonElement>(".remove-button");
        buttons?.forEach(button => {
            button.addEventListener("click", event => {
                const id = parseInt((event.target as HTMLButtonElement).dataset.id || "0", 10);
                this.removeItemFromWishlist(id);
            });
        });
    }
}

customElements.define("wishlist-page", WishlistPageComponent);
