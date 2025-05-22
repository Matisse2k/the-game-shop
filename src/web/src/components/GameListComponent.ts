import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";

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

.favorite-game {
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

.favorite-game:hover {
    background-color: rgb(87, 83, 206);
}

.game {
    background-color: green;
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 12px;
    cursor: pointer;
}

`;
export class GameListComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            return;
        }

        this.render();
    }

    private render(): void {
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
                    <section class="game-container">
                        <div class="game">
                            Game
                        </div>
                        <div class="favorite-game">
                            Favorited Game
                        </div>
                        <div class="game">
                            Game
                        </div>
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
    }
}

window.customElements.define("gamelist-component", GameListComponent);
