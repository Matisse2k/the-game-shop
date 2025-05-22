import { WishlistItem } from "@web/interfaces/IGetWishlistService";

interface WishlistItem {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    genre: string;
}

/**
 * Service for fetching wishlist items from the backend API.
 */
class WishlistPageComponent extends HTMLElement {
    private wishListService: IGetWishlistService = new GetWishlistService();
    private wishlistItems: WishlistItem[] = [];

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        void this.loadWishlistItems();
    }

    private async loadWishlistItems(): Promise<void> {
        try {
            this.wishlistItems = await this.wishListService.getAllWishlistItems();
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
                width: 50px;
                height: 4px;
                background-color: rgb(255, 255, 255);
            }
            .wishlist-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 10px;
                border: 1px solid #ccc;
                border-radius: 5px;
                margin-bottom: 10px;
                background-color: #f9f9f9;
                transition: background-color 0.3s;
            }
            .wishlist-item:hover {
                background-color: #f1f1f1;
            }
            .wishlist-item img {
                width: 50px;
                height: 50px;
                border-radius: 5px;
                margin-right: 10px;
            }
            .wishlist-item h3 {
                font-size: 1.2rem;
                margin: 0;
            }
            .wishlist-item p {
                font-size: 0.9rem;
                color: #666;
                margin: 0;
            }
            .wishlist-item button {
                background-color: #ecae20;
                color: white;
                border: none;
                padding: 5px 10px;
                border-radius: 5px;
                cursor: pointer;
                transition: background-color 0.3s;
            }
            .wishlist-item button:hover {
                background-color: #d89e1a;
            }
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
        const wishlistItemsContainer: HTMLDivElement | null = this.shadowRoot?.querySelector("#wishlist-items");
        if (wishlistItemsContainer) {
            wishlistItemsContainer.innerHTML = "";
            this.wishlistItems.forEach((item: WishlistItem) => {
                const itemElement: HTMLDivElement = document.createElement("div");
                itemElement.className = "wishlist-item";
                itemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.title}">
                    <div>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                    <button class="remove-button" data-id="${item.id}">Remove</button>
                `;
                wishlistItemsContainer.appendChild(itemElement);
            });
        }
    }

    private removeItemFromWishlist(id: number): void {
        this.wishlistItems = this.wishlistItems.filter((item: WishlistItem) => item.id !== id);
        this.renderWishlistItems();
    }

    private attachEventListeners(): void {
        const removeButtons: NodeListOf<HTMLButtonElement> | null = this.shadowRoot?.querySelectorAll(".remove-button");
        if (removeButtons) {
            removeButtons.forEach((button: HTMLButtonElement) => {
                button.addEventListener("click", (event: Event) => {
                    const id: number = parseInt((event.target as HTMLButtonElement).dataset.id || "0", 10);
                    this.removeItemFromWishlist(id);
                });
            });
        }
    }
}
window.customElements.define("wishlist-page", WishlistPageComponent);
