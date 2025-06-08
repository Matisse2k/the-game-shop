import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/GameListComponent";
import "@web/components/LoggedOutComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { Game, LoggedInUser } from "@shared/types";
import { UserService } from "@web/services/UserService";

const styles: string = css`
.container {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    width: 100%;
    box-sizing: border-box;
}

.content {
    margin: auto;
    padding: 1rem;
    width: 90%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    gap: 5%;
}

.list {
    width: 15%;
    height: 700px;
    box-shadow: 0 4px 15px rgba(55, 62, 152, 0.3);
    background: linear-gradient(135deg, #373e98 0%, #2d3277 100%);
    padding: 0 30px;
    border-radius: 15px;
    overflow: scroll;
}

.box {
    padding: 0 30px;
    border-radius: 15px;
    width: 70%;
    height: 700px;
    box-shadow: 0 4px 15px rgba(55, 62, 152, 0.3);
    background: linear-gradient(135deg, #373e98 0%, #2d3277 100%);
    overflow: scroll;
}

.description a {
  color: #ecae20;
  text-decoration: underline;
}

.play-button {
  padding: 10px 22px;
  background: #ecae20;
  color: #373e98;
  border: none;
  cursor: pointer;
  border-radius: 30px;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(236, 174, 32, 0.3);
}

.play-button:hover {
  background: white;
  color: #373e98;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(236, 174, 32, 0.4);
}

.play-button a {
  color: #373e98;
  text-decoration: none;
}

@media screen and (max-width: 1150px) {
  .content {
    flex-direction: column;
    width: 80%;
  }

  .box, .list {
    width: 100%;
    margin-bottom: 20px;
  }

  .list {
    height: auto;
  }
}
`;
export class LibraryPage extends HTMLElement {
    private _userService: UserService = new UserService();
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            return;
        }

        await this.render();
    }

    private async render(): Promise<void> {
        if (!this.shadowRoot) return;
        // Check if the user is logged in
        const userInfo: LoggedInUser | undefined = await this._userService.getUser();
        if (!userInfo) {
            const element: HTMLElement = html`
            <logout-component></logout-component>
          `;
            this.shadowRoot.firstChild?.remove();

            const elements: HTMLElement[] = htmlArray`
              <style>
                ${styles}
              </style>
            ${element}
            `;
            this.shadowRoot.append(...elements);
            return;
        }

        const element: HTMLElement = html`
    <div class="container">
      <webshop-navigation></webshop-navigation>
      <main class="content">
        <div class="list">
          <gamelist-component></gamelist-component>
        </div>
        <div class="box">
          <div id="game-info">
            <p>Select a game from the list to see details</p>
          </div>
        </div>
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

        // Listen for event
        const gameListComponent: Element | null = this.shadowRoot.querySelector("gamelist-component");

        gameListComponent?.addEventListener("game-selected", (e: Event) => {
            const customEvent: CustomEvent = e as CustomEvent<{ game: Game }>;
            // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
            const game: Game = customEvent.detail.game as Game;
            console.log(game);

            const infoContainer: HTMLElement | null | undefined = this.shadowRoot?.getElementById("game-info");
            if (infoContainer) {
                infoContainer.innerHTML = `
                  <h2 style="color: #fff;">${game.title}</h2>
                  <img src="${game.image}" alt="${game.title}" style="width: 100%; max-height: 300px; object-fit: contain; border-radius: 10px; margin: 1rem 0;" />
                  <button class="play-button"><a href="${game.url}">Play Game</a></button>
                  <p style="color: #ccc;"><strong>Price:</strong> €${game.price}</p>
                  <div class="description" style="color: #eee; margin-top: 1rem;">
                    ${game.description}
                  </div>
                `;
            }
        });
    }
}

window.customElements.define("library-page", LibraryPage);
