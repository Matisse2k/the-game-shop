import { Game, ownedGameList } from "@shared/types";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { LibraryService } from "@web/services/LibraryService";

const styles: string = css`
.container {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    width: 100%;
    box-sizing: border-box;
}

.content {
    color: white;
}

.favorite-container {
    margin-bottom: 30px;
}

.favorite-game, .game {
    background-color: rgb(77, 73, 185);
    padding: 10px;
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    transition: background-color 0.2s ease;
    margin-top: 10px;
    margin-bottom: 10px;
}

.game p, .favorite-game p {
    margin: 0;
}

.game:hover, .favorite-game:hover {
    background-color: white;
    color: rgb(77, 73, 185);
}

.star {
    width: 30px;
    height: 30px;
}

.star-image {
    width: 100%;
}

`;
export class GameListComponent extends HTMLElement {
    private _libraryService: LibraryService = new LibraryService();
    private _gameElement: HTMLElement | null | undefined = null;
    private _favoriteElement: HTMLElement | null | undefined = null;
    private game: Game | undefined = undefined;

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            return;
        }

        await this.render();
    }

    private async render(): Promise<void> {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div class="container">
                <main class="content">
                    <section class="favorite-container" id="favorite-container">
                        <div>
                            <h2>Favorited Games</h2>
                        </div>
                    </section>
                    <section class="game-container" id="game-container">
                    </section>
                </main>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();

        const elements: HTMLElement[] = htmlArray`
        <style>
            ${styles}
        </style>
        ${element}
        `;
        this.shadowRoot.append(...elements);

        const ownedGames: ownedGameList | undefined = await this._libraryService.getGamesByUser();
        this._gameElement = this.shadowRoot.getElementById("game-container");

        if (ownedGames) {
            for (const gameItem of ownedGames.games) {
                this.game = await this._libraryService.getGameById(gameItem.game_id);
                if (this.game) {
                    this.displayGames(this.game);
                }
            }
        }

        const favoritedGames: ownedGameList | undefined = await this._libraryService.getFavoritesByUser();
        this._favoriteElement = this.shadowRoot.getElementById("favorite-container");

        if (favoritedGames) {
            for (const gameItem of favoritedGames.games) {
                this.game = await this._libraryService.getGameById(gameItem.game_id);
                if (this.game) {
                    this.displayFavoriteGames(this.game);
                }
            }
        }
    }

    public displayGames(game: Game): boolean {
        const gameDiv: HTMLDivElement = document.createElement("div");
        gameDiv.className = "game";
        gameDiv.innerHTML = `
                        <p>${game.title}</p>
                    `;

        const starDiv: HTMLDivElement = document.createElement("div");
        starDiv.className = "star";
        starDiv.innerHTML = "<img src='assets/images/star-hollow.png' class='star-image'>";
        gameDiv.appendChild(starDiv);

        // Attach click listener that dispatches full game object
        starDiv.addEventListener("click", async () => {
            setTimeout(() => {
                window.location.reload();
            }, 100);
            await this._libraryService.addFavorite(game.id);
        });

        // Attach click listener that dispatches full game object
        gameDiv.addEventListener("click", () => {
            const event: CustomEvent = new CustomEvent("game-selected", {
                detail: { game },
                bubbles: true,
                composed: true,
            });

            this.dispatchEvent(event); // Important: dispatch on the custom element itself
        });

        this._gameElement?.appendChild(gameDiv);
        return true;
    }

    public displayFavoriteGames(game: Game): boolean {
        const gameDiv: HTMLDivElement = document.createElement("div");
        gameDiv.className = "favorite-game";
        gameDiv.innerHTML = `
                        <p>${game.title}</p>
                    `;

        const starDiv: HTMLDivElement = document.createElement("div");
        starDiv.className = "star";
        starDiv.innerHTML = "<img src='assets/images/star.png' class='star-image'>";
        gameDiv.appendChild(starDiv);

        // Attach click listener that dispatches full game object
        starDiv.addEventListener("click", async () => {
            setTimeout(() => {
                window.location.reload();
            }, 100);
            await this._libraryService.removeFavorite(game.id);
        });

        // Attach click listener that dispatches full game object
        gameDiv.addEventListener("click", () => {
            const event: CustomEvent = new CustomEvent("game-selected", {
                detail: { game },
                bubbles: true,
                composed: true,
            });

            this.dispatchEvent(event); // Important: dispatch on the custom element itself
        });

        this._favoriteElement?.appendChild(gameDiv);
        return true;
    }
}

window.customElements.define("gamelist-component", GameListComponent);
