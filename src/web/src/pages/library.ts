import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/GameListComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";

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

@media screen and (max-width: 1150px) {
  .content {
    flex-direction: column;
    width: 80%;
  }

  .box, .list {
    width: 100%;
    margin-bottom: 20px;
  }
}

`;
export class LibraryPage extends HTMLElement {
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
            <webshop-navigation></webshop-navigation>
                <main class="content">
                <div class="list">
                    <gamelist-component></gamelist-component>
                </div>
                <div class="box">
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
    }
}

window.customElements.define("library-page", LibraryPage);
