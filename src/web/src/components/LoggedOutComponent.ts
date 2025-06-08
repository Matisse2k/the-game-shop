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
  padding: 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
}

.box {
  width: 100%;
  max-width: 500px;
  background: linear-gradient(135deg, #373e98 0%, #2d3277 100%);
  color: #fff;
  text-align: center;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(55, 62, 152, 0.3);
}

.box h2 {
  margin-bottom: 1rem;
}

.box p {
  margin-bottom: 2rem;
  color: #ccc;
}

.button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #ffd700;
  color: #000;
  text-decoration: none;
  border-radius: 10px;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.button:hover {
  background-color: #e6c200;
}
`;

export class LoggedOutComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) return;

        setTimeout(() => {
            window.location.href = "login.html";
        }, 10000); // Redirect after 10 seconds

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
        <div class="container">
            <webshop-navigation></webshop-navigation>
            <main class="content">
                <div class="box">
                    <h2>You’ve been logged out</h2>
                    <p>Please log in again to access this page.</p>
                    <a href="login.html" class="button">Go to Login</a>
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

window.customElements.define("logout-component", LoggedOutComponent);
