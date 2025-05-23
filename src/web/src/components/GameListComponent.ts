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
    margin-top: 20px;
    margin-bottom: 20px;
}

.game:hover, .favorite-game:hover {
    background-color: rgb(87, 83, 206);
}

`;
export class GameListComponent extends HTMLElement {
    private _libraryService: LibraryService = new LibraryService();
    private _gameElement: HTMLElement | null | undefined = null;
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
                    <section class="favorite-container">
                        <div class="favorite-game">
                            Favorited Game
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

        if (ownedGames) {
            this._gameElement = this.shadowRoot.getElementById("game-container");

            for (const gameItem of ownedGames.games) {
                this.game = await this._libraryService.getGameById(gameItem.game_id);
                if (this.game) {
                    console.log(this.game);

                    const gameDiv: HTMLDivElement = document.createElement("div");
                    gameDiv.className = "game";
                    gameDiv.textContent = this.game.title;

                    const game: Game = this.game;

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
                }
            }
        }
    }
}

window.customElements.define("gamelist-component", GameListComponent);
