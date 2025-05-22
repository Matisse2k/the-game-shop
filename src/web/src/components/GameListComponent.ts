import { Game, ownedGameList } from "@shared/types";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { GetGameService } from "@web/services/GetGameService";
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

.favorite {
    margin-top: 20px;
    margin-bottom: 20px;
}

.favorite-container {
    margin-bottom: 30px;
}

.favorite-game, .game {
    background-color: rgb(77, 73, 185);
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    transition: background-color 0.2s ease;
}

.game:hover, .favorite-game:hover {
    background-color: rgb(87, 83, 206);
}

`;
export class GameListComponent extends HTMLElement {
    private _libraryService: LibraryService = new LibraryService();
    private gameService: GetGameService = new GetGameService();
    private _gameElement: HTMLElement | null | undefined = null;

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
                    <section class="favorite">
                        Favorites
                    </section>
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

            const game: Game = await this.gameService.getGameById(ownedGames.games[0].game_id);

            const gameDiv: HTMLDivElement = document.createElement("div");
            gameDiv.className = "game";
            gameDiv.textContent = game.title;
            this._gameElement?.appendChild(gameDiv);
        }
    }
}

window.customElements.define("gamelist-component", GameListComponent);
